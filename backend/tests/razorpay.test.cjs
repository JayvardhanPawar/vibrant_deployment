const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");

test("Razorpay order, verification, retry and webhook flows (mock DB and gateway)", async () => {
  const env = { RAZORPAY_ENABLED: "true", RAZORPAY_KEY_ID: "rzp_test_mock",
    RAZORPAY_KEY_SECRET: "mock-test-secret", RAZORPAY_WEBHOOK_SECRET: "mock-webhook-secret" };
  const gateway = require("../services/razorpayService");
  const previous = Object.fromEntries(Object.keys(env).map(key => [key, process.env[key]]));
  Object.assign(process.env, env);
  const realFetch = global.fetch;
  const order = { id: 5, order_number: "VIABC", customer_id: 7, payment_method: "razorpay",
    payment_status: "pending", order_status: "pending_confirmation", quote_response: "approved", total_amount: "118.00" };
  const payment = { id: 8, order_id: 5, provider_order_id: null, provider_payment_id: null,
    payment_method: "razorpay", amount: "118.00", payment_status: "pending" };
  let created = 0, writes = 0, provider, payments = [];
  const captured = { id: "pay_mock", order_id: "order_mock", amount: 11800,
    currency: "INR", status: "captured", captured: true, amount_refunded: 0 };
  const db = {
    async getConnection() { return {
      async beginTransaction(){}, async commit(){}, async rollback(){}, release(){},
      async query(sql, params) {
        if (sql.startsWith("SELECT * FROM orders")) return [[params[0] === 5 ? order : undefined].filter(Boolean)];
        if (sql.startsWith("SELECT * FROM payments")) return [[payment]];
        if (sql.startsWith("UPDATE payments SET provider_order_id")) payment.provider_order_id = params[0];
        else if (sql.startsWith("UPDATE payments SET provider_payment_id")) {
          writes++;
          payment.provider_payment_id = params[0]; payment.payment_status = "paid";
        } else if (sql.startsWith("UPDATE orders SET payment_status")) order.payment_status = "paid";
        else throw Error("Unexpected SQL: " + sql);
        return [{ affectedRows: 1 }];
      }
    }; },
    async query(sql, params) {
      if (sql.startsWith("SELECT order_id FROM payments")) return [[...(params[0] === payment.provider_order_id ? [{ order_id: 5 }] : [])]];
      if (sql.startsWith("SELECT id FROM admins")) return [[{ id: 1 }]];
      if (sql.includes("INSERT IGNORE INTO admin_notifications")) return [{ affectedRows: 1 }];
      throw Error("Unexpected query: " + sql);
    }
  };
  global.fetch = async (url, options) => {
    const p = new URL(url);
    let data;
    if (p.pathname === "/v1/orders" && options.method === "POST") {
      created++;
      const body = JSON.parse(options.body);
      assert.equal(body.amount, 11800); assert.equal(body.currency, "INR");
      provider = { ...body, id: "order_mock", status: "created" };
      data = provider;
    } else if (p.pathname === "/v1/orders") data = { items: provider ? [provider] : [] };
    else if (p.pathname === "/v1/orders/order_mock") data = provider;
    else if (p.pathname === "/v1/orders/order_mock/payments") data = { items: payments };
    else if (p.pathname === "/v1/payments/pay_mock") data = payments[0];
    else throw Error("Unexpected API path: " + p.pathname);
    return { ok: true, json: async () => data };
  };
  const routes = new Map();
  const moduleObject = { exports: {} };
  const code = fs.readFileSync(path.join(__dirname, "../routes/razorpay.js"), "utf8");
  vm.runInNewContext(code, {
    require(name) {
      if (name === "express") return { Router: () => ({ post: (p, auth, fn) => routes.set(p, fn) }) };
      if (name === "../db") return db;
      if (name === "../middleware/customerAuth") return { requireCustomer(){} };
      if (name === "../services/razorpayService") return gateway;
      throw Error(name);
    },
    module: moduleObject, Buffer, console
  });
  const { webhook } = moduleObject.exports;
  const session = routes.get("/orders/:id/session");
  const verify = routes.get("/orders/:id/verify");
  async function invoke(handler, body, customerId = 7, signature) {
    let status = 200, data;
    const res = { status(n){status=n;return this;}, json(value){data=value;return this;}, sendStatus(n){status=n;return this;} };
    await handler({ params: { id: "5" }, body, customerId, get: () => signature }, res);
    return { status, data };
  }
  function sign(message, secret = env.RAZORPAY_KEY_SECRET) {
    return crypto.createHmac("sha256",secret).update(message).digest("hex");
  }
  const callback = { razorpay_order_id:"order_mock", razorpay_payment_id:"pay_mock",
    razorpay_signature:sign("order_mock|pay_mock") };
  try {
    assert.equal(gateway.amountInPaise("1.01"),101);
    assert.equal(gateway.amountInPaise("1.005"),null);
    assert.equal((await invoke(session, {}, 99)).status,404);
    assert.equal(created,0);
    assert.equal((await invoke(session,{ open_checkout:false })).data.state,"pending");
    assert.equal((await invoke(session,{})).data.checkout.order_id,"order_mock");
    assert.equal((await invoke(session,{})).data.checkout.order_id,"order_mock");
    assert.equal(created,1);
    // Simulate gateway create success but lost DB write; recover by receipt.
    payment.provider_order_id = null;
    assert.equal((await invoke(session,{})).data.checkout.order_id,"order_mock");
    assert.equal(created,1);
    assert.equal((await invoke(verify,{...callback, razorpay_signature:"0".repeat(64)})).status,400);
    assert.equal(order.payment_status,"pending");
    payments = [{...captured,status:"authorized",captured:false}];
    assert.equal((await invoke(verify,callback)).data.state,"processing");
    assert.equal((await invoke(session,{})).data.state,"processing");
    payments = [{...captured,amount:1}];
    assert.equal((await invoke(verify,callback)).status,409);
    assert.equal(writes,0);
    payments = [captured]; provider.status="paid";
    assert.equal((await invoke(verify,callback)).data.state,"paid");
    assert.equal(order.payment_status,"paid");
    assert.equal(payment.provider_payment_id,"pay_mock");
    const event = Buffer.from(JSON.stringify({event:"payment.captured",payload:{payment:{entity:captured}}}));
    const signature = sign(event,env.RAZORPAY_WEBHOOK_SECRET);
    assert.equal((await invoke(webhook,event,7,"0".repeat(64))).status,400);
    assert.equal((await invoke(webhook,event,7,signature)).status,200);
    assert.equal(writes,1);
    // A late capture after cancellation must not reopen or fulfil the order.
    order.order_status="cancelled"; order.payment_status="cancelled";
    payment.payment_status="cancelled"; payment.provider_payment_id=null;
    assert.equal((await invoke(webhook,event,7,signature)).status,200);
    assert.equal(order.order_status,"cancelled"); assert.equal(order.payment_status,"paid");
    order.payment_status="refunded"; payment.payment_status="refunded";
    assert.equal((await invoke(webhook,event,7,signature)).status,200);
    assert.equal(order.payment_status,"refunded"); assert.equal(writes,2);
  } finally {
    global.fetch = realFetch;
    for (const [key,value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
});
