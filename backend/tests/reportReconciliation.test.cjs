const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const w = require("../services/reportReconciliation");
const order = (overrides = {}) => ({ id:"1", report_date:"2026-12-10", order_number:"TEST-1",
  total_amount:"1180.00", order_status:"delivered", payment_method:"razorpay", payment_status:"paid", is_replacement:0, ...overrides });
const payment = (overrides = {}) => ({ id:"10", order_id:"1", amount:"1180.00", payment_method:"razorpay",
  payment_status:"paid", provider_payment_id:"pay_test_1", ...overrides });
const collection = (overrides = {}) => ({ id:"20", order_id:"1", amount:"1180.00", collection_method:"upi",
  transaction_reference:"TEST_UPI", collection_status:"verified", ...overrides });
const refund = (overrides = {}) => ({ id:"30", order_id:"1", payment_id:"10", refund_amount:"590.00",
  refund_status:"refunded", transaction_reference:"TEST_REFUND", ...overrides });
const summarize = (...items) => {
  const t = w.createAggregate();
  items.forEach(i => w.addOrder(t,i));
  return w.finishAggregate(t);
};

test("date filter is inclusive, IST-based, bounded to 366 days, rejects malformed input", () => {
  const now = new Date("2026-12-27T20:00:00Z");
  assert.equal(w.istDate(now),"2026-12-28");
  assert.deepEqual(w.dateRange({},now),{from:"2026-11-29",to:"2026-12-28"});
  assert.equal(w.dateRange({from:"2026-02-30",to:"2026-12-28"},now),null);
  assert.equal(w.dateRange({from:"2024-12-28",to:"2026-12-28"},now),null);
  assert.equal(w.dateRange({from:"2026-12-28",to:"2026-12-29"},now),null);
  assert.equal(w.dateRange({from:["2026-12-28"],to:"2026-12-28"},now),null);
  assert.deepEqual(w.dateRange({from:"2026-12-28",to:"2026-12-28"},now),{from:"2026-12-28",to:"2026-12-28"});
});
test("paise conversion is exact and rejects malformed values", () => {
  assert.equal(w.toPaise("0.01"),1);
  assert.equal(w.toPaise("1180.99"),118099);
  for (const value of [null,"", "1.005", "-1","NaN","1e3",undefined]) assert.equal(w.toPaise(value),null);
});
test("paid COD appears once in receipts; verified UPI is separate evidence", () => {
  const r = w.reconcileOrder(order({payment_method:"cod"}),[payment({payment_method:"cod",provider_payment_id:null})],[collection()]);
  assert.deepEqual(r.issues,[]);
  const s = summarize(r);
  assert.equal(s.reconciliation.gross_received,1180);
  assert.equal(s.reconciliation.cod_received,1180);
  assert.equal(s.reconciliation.online_received,0);
  assert.equal(s.cod_collections.verified_amount,1180);
  assert.equal(s.cod_collections.verified_upi,1180);
  assert.equal(s.reconciliation.net_received,1180);
});
test("submitted COD is not paid revenue; rejected attempts are not counted as receipts", () => {
  const r = w.reconcileOrder(order({payment_method:"cod",payment_status:"pending"}),
    [payment({payment_method:"cod",payment_status:"pending",provider_payment_id:null})],
    [collection({collection_status:"submitted"}),collection({collection_status:"rejected"})]);
  const s = summarize(r);
  assert.equal(s.reconciliation.gross_received,0);
  assert.equal(s.reconciliation.uncollected_order_balance,1180);
  assert.equal(s.cod_collections.pending_amount,1180);
  assert.equal(s.cod_collections.rejected_count,1);
  assert.deepEqual(r.issues,[]);
});
test("partial refund reduces net receipts but preserves paid original payment", () => {
  const r = w.reconcileOrder(order(),[payment()],[],[refund()]);
  const s = summarize(r);
  assert.equal(s.reconciliation.gross_received,1180);
  assert.equal(s.reconciliation.completed_refunds,590);
  assert.equal(s.reconciliation.net_received,590);
  assert.deepEqual(r.issues,[]);
  assert.equal(s.sales.collected_revenue,590);
  assert.equal(s.daily_sales[0].collected_revenue,590);
});
test("full refund retains gross history and reduces net to zero, even on cancellation", () => {
  const r = w.reconcileOrder(order({order_status:"cancelled",payment_status:"refunded"}),
    [payment({payment_status:"refunded"})],[],[refund({refund_amount:"1180.00"})]);
  const s = summarize(r);
  assert.equal(s.sales.order_value,0);
  assert.equal(s.reconciliation.gross_received,1180);
  assert.equal(s.reconciliation.completed_refunds,1180);
  assert.equal(s.reconciliation.net_received,0);
  assert.deepEqual(r.issues,[]);
});
test("captured cancelled orders remain recorded and flag refund due", () => {
  const r = w.reconcileOrder(order({order_status:"cancelled"}),[payment()]);
  assert.equal(r.refundDue,118000);
  assert.ok(r.issues.includes("CANCELLED_ORDER_REFUND_DUE"));
  const s = summarize(r);
  assert.equal(s.reconciliation.cancelled_refund_due,1180);
  assert.equal(s.sales.order_value,0);
  assert.equal(s.reconciliation.net_received,1180);
});
test("processing and failed refunds do not reduce net receipts", () => {
  for (const status of ["processing","failed"]) {
    const r = w.reconcileOrder(order(),[payment()],[],[refund({refund_status:status})]);
    assert.equal(r.net,118000);
    assert.equal(r.completed.amount,0);
    assert.equal(r[status].amount,59000);
  }
});
test("duplicate payments, missing verification, missing refs and excess refund are flagged without hiding records", () => {
  const r = w.reconcileOrder(order({payment_method:"cod"}),[
    payment({payment_method:"cod",provider_payment_id:null}),
    payment({id:"11",payment_method:"cod",provider_payment_id:null})
  ],[],[refund({refund_amount:"2500.00",transaction_reference:null})]);
  for (const flag of ["MULTIPLE_PAYMENT_RECORDS","MULTIPLE_COLLECTED_PAYMENTS","MISSING_OR_DUPLICATE_COD_VERIFICATION","REFUND_EXCEEDS_COLLECTED","MISSING_REFUND_REFERENCE"]) assert.ok(r.issues.includes(flag),flag);
  assert.equal(r.gross,236000);
  assert.equal(r.net,-14000);
  const s = summarize(r);
  assert.equal(s.reconciliation.issue_orders,1);
  assert.equal(s.reconciliation.net_received,-140);
});
test("missing or mismatched records are not fabricated; replacement excluded from commercial order value", () => {
  const missing = w.reconcileOrder(order(),[],[],[]);
  assert.equal(missing.gross,0);
  assert.ok(missing.issues.includes("MISSING_PAYMENT_RECORD"));
  assert.ok(missing.issues.includes("PAYMENT_STATUS_MISMATCH"));
  const replacement = w.reconcileOrder(order({id:"2",is_replacement:1,total_amount:"0.00",payment_status:"pending"}),[],[],[]);
  const s = summarize(missing,replacement);
  assert.equal(s.sales.replacement_orders,1);
  assert.equal(s.sales.order_value,1180);
  assert.equal(s.sales.average_order_value,1180);
  assert.equal(s.sales.total_orders,2);
});
test("full-refund status mismatches and refund-payment links are flagged", () => {
  const r = w.reconcileOrder(order(),[payment()],[],[refund({refund_amount:"1180.00",payment_id:"99"})]);
  assert.ok(r.issues.includes("REFUND_PAYMENT_LINK_MISMATCH"));
  const wrong = w.reconcileOrder(order({payment_status:"refunded"}),[payment({payment_status:"refunded"})],[],[refund()]);
  assert.ok(wrong.issues.includes("FULL_REFUND_STATUS_MISMATCH"));
});
test("COD verification requires one matching pending payment and one active collection", () => {
  const pending = [payment({payment_method:"cod",payment_status:"pending"})];
  assert.equal(w.codVerificationMatches(118000,"20",[collection()],pending),true);
  assert.equal(w.codVerificationMatches(118000,"20",[collection()],[]),false);
  assert.equal(w.codVerificationMatches(118000,"20",[collection(),collection({id:"21"})],pending),false);
  assert.equal(w.codVerificationMatches(118000,"20",[collection()],[...pending,payment({id:"11"})]),false);
  assert.equal(w.codVerificationMatches(118000,"20",[collection()],[payment({amount:"1.00",payment_method:"cod",payment_status:"pending"})]),false);
});
test("readBatch uses independent child queries and detects cross-order duplicate payment reference", async () => {
  const sample = order();
  const calls = [];
  const db = {query: async (sql, params) => {
    calls.push({sql,params});
    if (sql.includes("FROM orders o")) return [[sample]];
    if (sql.includes("HAVING COUNT(*)")) return [sql.includes("FROM payments") ? [{reference_value:"pay_test_1"}] : [{reference_value:"TEST_REFUND"}]];
    if (sql.includes("FROM payments")) return [[payment()]];
    if (sql.includes("FROM refunds")) return [[refund()]];
    if (sql.includes("FROM cod_collections")) return [[]];
    throw new Error("Unexpected query");
  }};
  const rows = await w.readBatch(db,{from:"2026-12-01",to:"2026-12-28"},"0",100);
  assert.equal(rows.length,1);
  assert.equal(rows[0].gross,118000);
  assert.equal(rows[0].net,59000);
  assert.ok(rows[0].issues.includes("DUPLICATE_GATEWAY_REFERENCE"));
  assert.ok(rows[0].issues.includes("DUPLICATE_REFUND_REFERENCE"));
  assert.deepEqual(calls[0].params,["2026-12-01","2026-12-28","0",100]);
  calls.slice(1,4).forEach(c=>assert.deepEqual(c.params,["1"]));
  assert.equal(w.publicRow(rows[0]).gateway_references,"pay_test_1");
});
test("read-only consistent snapshot commits and releases; errors roll back", async () => {
  const events=[];
  const pool={getConnection:async()=>({query:async sql=>events.push(sql),commit:async()=>events.push("commit"),rollback:async()=>events.push("rollback"),release:()=>events.push("release")})};
  assert.equal(await w.withSnapshot(pool,async()=>42),42);
  assert.deepEqual(events,["SET TRANSACTION ISOLATION LEVEL REPEATABLE READ","START TRANSACTION READ ONLY","commit","release"]);
  events.length=0;
  await assert.rejects(w.withSnapshot(pool,async()=>{throw new Error("mock")}),/mock/);
  assert.deepEqual(events.slice(-2),["rollback","release"]);
});
test("route permission and cursor pagination use report service without a live database", async () => {
  const routes={};
  const fakeExpress={Router:()=>({get:(name,...handlers)=>{routes[name]=handlers;}})};
  const permission = (module,action)=>({module,action});
  const fakeService={...w,withSnapshot:async(_,op)=>op({
    query:async sql=>{
      if(sql.includes("FROM products"))return [[{}]];
      if(sql.includes("FROM order_items")||sql.includes("FROM delivery_staff"))return [[]];
      throw new Error(sql);
    }
  }),readBatch:async(_,range,after,limit)=>{
    const rows=[order(),order({id:"2",order_number:"TEST-2",payment_status:"pending"}),order({id:"3",order_number:"TEST-3"})];
    return rows.filter(x=>Number(x.id)>Number(after)).slice(0,limit).map(x=>w.reconcileOrder(x,x.id==="2"?[]:[payment({order_id:x.id})]));
  }};
  const mod={exports:{}};
  const src=fs.readFileSync(path.join(__dirname,"../routes/reports.js"),"utf8");
  new Function("require","module","exports",src)((name)=>{
    if(name==="express")return fakeExpress;
    if(name==="../db")return {};
    if(name==="../middleware/adminAuth")return {requireAdmin:"admin",requirePermission:permission,requireAnyPermission:x=>x};
    if(name==="../services/reportReconciliation")return fakeService;
    throw new Error(name);
  },mod,mod.exports);
  assert.deepEqual(routes["/reconciliation"][1],{module:"reports",action:"view"});
  const invoke=async(route,query)=>{
    const res={code:200,body:null,set(){return this},status(k){this.code=k;return this},json(x){this.body=x;return this}};
    await routes[route].at(-1)({query},res);
    return res;
  };
  const query={from:"2026-12-01",to:"2026-12-10"};
  // Date validation uses real clock. Use a date always in the past for mocked route reads.
  query.from="2025-01-01";query.to="2025-01-31";
  const summary=await invoke("/summary",query);
  assert.equal(summary.code,200);
  assert.equal(summary.body.sales.total_orders,3);
  assert.equal(summary.body.reconciliation.issue_orders,1);
  const all=await invoke("/reconciliation",{...query,limit:"1"});
  assert.equal(all.body.rows.length,1);assert.equal(all.body.next_cursor,"1");
  const review=await invoke("/reconciliation",{...query,review:"issues",limit:"1"});
  assert.equal(review.body.rows[0].order_id,"2");assert.equal(review.body.next_cursor,null);
  assert.equal((await invoke("/reconciliation",{...query,limit:"101"})).code,400);
});
