const { test } = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const w = require('../services/returnWorkflow');
const line = { order_item_id: 11, original_line_total: '1180.00', original_quantity: 2, quantity: 1 };
const replacement = { request_type: 'replacement', inspection_result: 'passed', return_status: 'replacement_pending', replacement_status: 'packed' };
test('GST-inclusive partial and full merchandise refunds', () => {
  assert.equal(w.lineRefundPaise(line), 59000);
  assert.equal(w.lineRefundPaise({ ...line, quantity: 2 }), 118000);
  assert.equal(w.quoteReturn([line, { ...line, order_item_id: 12 }]).amount, '1180.00');
  assert.equal(w.lineRefundPaise({ ...line, original_line_total: '10.00', original_quantity: 3 }), 333);
});
test('reject invalid, missing and duplicate item snapshots', () => {
  assert.equal(w.lineRefundPaise({ ...line, quantity: 3 }), null);
  assert.equal(w.lineRefundPaise({ ...line, original_line_total: null }), null);
  assert.equal(w.quoteReturn([line, line]).amount, null);
  assert.equal(w.quoteReturn([]).amount, null);
  assert.equal(w.paise('-1'), null);
});
test('return item query joins the original order and product', async () => {
  const db = { query: async (sql, params) => {
    assert.match(sql, /oi\.id = pri\.order_item_id AND oi\.order_id = \?/);
    assert.match(sql, /oi\.product_id = pri\.product_id/);
    assert.deepEqual(params, [55, 66]);
    return [[line]];
  } };
  assert.equal((await w.loadReturnItems(db, 66, 55)).amount, '590.00');
});
test('replacement requires passed inspection and strictly sequential stages', () => {
  assert.equal(w.replacementAllowed({ ...replacement, inspection_result: 'failed' }, 'shipped', 'admin'), false);
  assert.equal(w.replacementAllowed(replacement, 'delivered', 'admin'), false);
  assert.equal(w.replacementAllowed(replacement, 'shipped', 'admin'), true);
  assert.equal(w.replacementAllowed(replacement, 'shipped', 'delivery'), false);
  const staff = { ...replacement, replacement_delivery_staff_id: 4 };
  assert.equal(w.replacementAllowed(staff, 'shipped', 'admin'), false);
  assert.equal(w.replacementAllowed(staff, 'shipped', 'delivery'), true);
  assert.equal(w.replacementAllowed(staff, 'packed', 'admin'), true);
  assert.equal(w.replacementAllowed({ ...replacement, return_status: 'replacement_delivered', replacement_status: 'delivered' }, 'delivered', 'admin'), false);
});
test('refund eligibility requires paid cancellation or passed return inspection', () => {
  const order = { payment_status: 'paid', order_status: 'delivered' };
  const item = { request_type: 'refund', inspection_result: 'passed', return_status: 'refund_pending' };
  assert.equal(w.validRefundOrder(order, item), true);
  assert.equal(w.validRefundOrder(order, null), false);
  assert.equal(w.validRefundOrder({ ...order, order_status: 'cancelled' }, null), true);
  assert.equal(w.validRefundOrder({ ...order, payment_status: 'pending' }, item), false);
  assert.equal(w.validRefundOrder(order, { ...item, inspection_result: 'failed' }), false);
  assert.equal(w.validRefundOrder(order, replacement), false);
});
test('refund destination access is restricted', () => {
  assert.equal(w.mayViewDestination({ role: 'master' }), true);
  assert.equal(w.mayViewDestination({ permissions: { refunds: { view: true } } }), true);
  assert.equal(w.mayViewDestination({ permissions: { returns_replacements: { view: true } } }), false);
});
test('require valid authenticated refund destination', () => {
  const old = process.env.REFUND_DETAILS_ENCRYPTION_KEY;
  const key = crypto.randomBytes(32);
  try {
    process.env.REFUND_DETAILS_ENCRYPTION_KEY = key.toString('hex');
    const iv = crypto.randomBytes(12);
    const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
    const encrypted = Buffer.concat([cipher.update(JSON.stringify({ upi_id: 'test@example' })), cipher.final()]);
    const value = [iv, cipher.getAuthTag(), encrypted].map(b => b.toString('hex')).join(':');
    assert.equal(w.validRefundDestination(value, 'upi'), true);
    assert.equal(w.validRefundDestination(value, 'bank_transfer'), false);
    process.env.REFUND_DETAILS_ENCRYPTION_KEY = crypto.randomBytes(32).toString('hex');
    assert.equal(w.validRefundDestination(value, 'upi'), false);
    assert.equal(w.validRefundDestination('invalid', 'upi'), false);
  } finally {
    if (old === undefined) delete process.env.REFUND_DETAILS_ENCRYPTION_KEY;
    else process.env.REFUND_DETAILS_ENCRYPTION_KEY = old;
  }
});
