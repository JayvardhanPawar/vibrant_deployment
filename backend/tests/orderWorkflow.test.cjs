const { test } = require("node:test");
const assert = require("node:assert/strict");
const workflow = require("../services/orderWorkflow");
const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");

const order = (patch = {}) => ({
  id: 11, order_number: "VI_TEST", payment_method: "cod", payment_status: "pending",
  order_status: "pending_confirmation", shipping_status: "quoted", delivery_staff_id: null,
  is_replacement: 0, ...patch
});

test("admin next action, cancellation and payment rules", () => {
  const states = [
    ["pending_confirmation", "confirmed"], ["confirmed", "processing"],
    ["processing", "packing"], ["packing", "ready_to_ship"]
  ];
  for (const [old, next] of states) {
    const result = workflow.adminWorkflow(order({ order_status: old }));
    assert.ok(result.allowed_statuses.includes(next));
    assert.ok(!result.allowed_statuses.includes("delivered"));
  }
  assert.deepEqual(workflow.adminWorkflow(order({ payment_method: "razorpay" })).allowed_statuses, ["cancelled"]);
  assert.ok(workflow.adminWorkflow(order({ payment_method: "razorpay", payment_status: "paid" })).allowed_statuses.includes("confirmed"));
  const ready = order({ order_status: "ready_to_ship", shipping_status: "ready_to_ship" });
  assert.deepEqual(workflow.adminWorkflow(ready).allowed_statuses, []);
  assert.deepEqual(workflow.adminWorkflow({ ...ready, delivery_staff_id: 5 }).allowed_statuses, ["shipped"]);
  assert.deepEqual(workflow.adminWorkflow({ ...ready, delivery_staff_id: 5, delivery_staff_active: 0 }).allowed_statuses, []);
  assert.deepEqual(workflow.adminWorkflow({ ...ready, payment_method: "razorpay", payment_status: "paid" }).allowed_statuses, ["shipped"]);
  const shipped = { ...ready, order_status: "shipped", shipping_status: "shipped", delivery_staff_id: 5 };
  assert.deepEqual(workflow.adminWorkflow(shipped).allowed_statuses, []);
  assert.equal(workflow.adminWorkflow(shipped).can_unassign_delivery, false);
  assert.deepEqual(workflow.adminWorkflow({ ...shipped, payment_method: "razorpay", payment_status: "paid" }).allowed_statuses, ["delivered"]);
  assert.equal(workflow.canCancelOrder(order()), true);
  assert.equal(workflow.canCancelOrder(order({ packing_started_at: "2026-01-01" })), false);
  assert.equal(workflow.canCancelOrder(order({ shipping_status: "in_transit" })), false);
  assert.equal(workflow.canCancelOrder(order({ order_status: "cancelled" })), false);
});

test("delivery action eligibility, retry after failed delivery and legacy status recovery", () => {
  const ready = order({ order_status: "ready_to_ship", shipping_status: "ready_to_ship", delivery_staff_id: 5 });
  assert.deepEqual(workflow.staffDeliveryStatuses(ready), ["shipped"]);
  assert.deepEqual(workflow.staffDeliveryStatuses({ ...ready, delivery_staff_id: null }), []);
  assert.deepEqual(workflow.staffDeliveryStatuses({ ...ready, order_status: "cancelled" }), []);
  assert.deepEqual(workflow.staffDeliveryStatuses({ ...ready, payment_method: "razorpay", payment_status: "paid" }), []);
  const legacy = { ...ready, shipping_status: "in_transit" };
  assert.ok(workflow.staffDeliveryStatuses(legacy).includes("out_for_delivery"));
  assert.deepEqual(workflow.staffDeliveryStatuses({ ...ready, order_status: "shipped", shipping_status: "delivery_failed" }), ["out_for_delivery"]);
  assert.equal(workflow.orderStatusForShipping("in_transit"), "shipped");
  assert.equal(workflow.orderStatusForShipping("delivery_failed"), "shipped");
  assert.equal(workflow.orderStatusForShipping("delivered"), "delivered");
});

// Load the actual route handlers with isolated DB and Express substitutes.
// No real database, external service, email, or credentials are used.
function loadRoute(name, db) {
  const handlers = new Map();
  const router = Object.fromEntries(["get","post","patch","put","delete"].map(method =>
    [method, (route, ...fns) => handlers.set(method + " " + route, fns.at(-1))]));
  const permissions = { requireAdmin(){}, requirePermission(){return ()=>{};},
    requireAnyPermission(){return ()=>{};}, requireMasterAdmin(){} };
  const exportsObj={ exports: {} };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,"../routes",name+".js"),"utf8"),{
    module: exportsObj,
    console, process, Buffer, URL, Date,
    require(id) {
      if(id==="express") return {Router:()=>router};
      if(id==="../db") return db;
      if(id==="../services/orderWorkflow") return workflow;
      if(id==="../middleware/adminAuth") return permissions;
      if(id==="../middleware/customerAuth") return {requireCustomer(){}};
      if(id==="../services/emailService") return {sendEmail:async()=>({success:true})};
      if(id==="../services/razorpayService") return {isRazorpayEnabled:()=>true};
      if(id==="crypto") return require("node:crypto");
      return {}; // Other services are not invoked by these isolated routes.
    }
  });
  return handlers;
}

async function call(handler, body, staffId=5) {
  let code=200, data;
  const res={status(n){code=n;return this;},json(value){data=value;return this;}};
  await handler({params:{id:"11"},body,deliveryStaff:{id:String(staffId)},admin:{id:1}},res);
  return {code,data};
}

test("actual delivery route synchronizes statuses, records history, preserves COD pending payment", async () => {
  const state=order({order_status:"ready_to_ship",shipping_status:"ready_to_ship",delivery_staff_id:5});
  let commits=0, history=0, rollbacks=0;
  const db={
    async getConnection(){return {
      async beginTransaction(){}, async rollback(){rollbacks++;},
      async commit(){commits++;}, release(){},
      async query(sql, params){
        if(sql.includes("SELECT id, delivery_staff_id")) return [[{...state}]];
        if(sql.includes("SET shipping_status = 'delivered'")){
          Object.assign(state,{order_status:"delivered",shipping_status:"delivered",delivery_payment_received:params[0]});
        } else if(sql.includes("SET shipping_status = ?")){
          state.shipping_status=params[0]; state.order_status="shipped";
        } else if(sql.includes("INSERT INTO order_status_history")){
          assert.ok(sql.includes("changed_by_type, changed_by")); assert.ok(sql.includes("'delivery'")); history++;
        } else throw Error("Unexpected SQL: "+sql);
        return [{affectedRows:1}];
      }
    };},
    async query(sql){
      if(sql.startsWith("SELECT id FROM admins"))return [[]];
      if(sql.includes("SELECT o.order_number, c.full_name, c.email"))return [[]];
      throw Error("Unexpected DB query "+sql);
    }
  };
  const handler=loadRoute("delivery",db).get("patch /orders/:id/delivery-status");
  assert.equal((await call(handler,{shipping_status:"shipped"},9)).code,404);
  assert.equal((await call(handler,{shipping_status:"delivered",payment_received:true})).code,409);
  assert.equal((await call(handler,{shipping_status:"shipped"})).code,200);
  assert.equal(state.order_status,"shipped"); assert.equal(state.shipping_status,"shipped");
  assert.equal((await call(handler,{shipping_status:"shipped"})).code,200);
  assert.equal(commits,1); assert.equal(history,1);
  assert.equal((await call(handler,{shipping_status:"delivery_failed"})).code,400);
  assert.equal((await call(handler,{shipping_status:"out_for_delivery"})).code,200);
  assert.equal((await call(handler,{shipping_status:"delivered"})).code,400);
  assert.equal((await call(handler,{shipping_status:"delivered",payment_received:true})).code,200);
  assert.equal(state.order_status,"delivered");
  assert.equal(state.shipping_status,"delivered");
  assert.equal(state.payment_status,"pending");
  assert.equal(state.delivery_payment_received,1);
  assert.equal(commits,3); assert.equal(history,3);
  assert.ok(rollbacks>=3);
});

test("actual admin route prevents skipped stages, unpaid online, and direct COD delivery", async () => {
  const state=order({ order_status:"ready_to_ship", shipping_status:"ready_to_ship", delivery_staff_id:null });
  let commits=0, history=0;
  const db={
    async getConnection(){return {
      async beginTransaction(){},async rollback(){},async commit(){commits++;},release(){},
      async query(sql,params){
        if(sql.startsWith("SELECT * FROM orders"))return [[{...state}]];
        if(sql.startsWith("SELECT is_active FROM delivery_staff"))return [[{is_active:1}]];
        if(sql.includes("shipping_status = 'shipped'"))state.shipping_status="shipped";
        else if(sql.includes("SET order_status = ?"))state.order_status=params[0];
        else if(sql.includes("INSERT INTO order_status_history"))history++;
        else throw Error("Unexpected SQL "+sql);
        return [{affectedRows:1}];
      }
    };},
    async query(){return [[]];}
  };
  const handler=loadRoute("orders",db).get("patch /admin/:id/status");
  assert.equal((await call(handler,{order_status:"shipped"})).code,409);
  state.delivery_staff_id=5;
  assert.equal((await call(handler,{order_status:"shipped"})).code,200);
  assert.equal(state.order_status,"shipped"); assert.equal(state.shipping_status,"shipped");
  assert.equal((await call(handler,{order_status:"shipped"})).code,200);
  assert.equal((await call(handler,{order_status:"delivered"})).code,409);
  assert.equal(commits,1); assert.equal(history,1);
  Object.assign(state,order({ payment_method:"razorpay", payment_status:"pending" }));
  assert.equal((await call(handler,{order_status:"confirmed"})).code,409);
  assert.equal((await call(handler,{order_status:"packing"})).code,409);
});
