const { validateSellerConfig } = require("./sellerConfig");

const money = (value) => Number((Number(value || 0)).toFixed(2));
const financialYear = (date) => {
  const d = new Date(date);
  const startYear = d.getMonth() >= 3 ? d.getFullYear() : d.getFullYear() - 1;
  return `${startYear}-${String(startYear + 1).slice(-2)}`;
};
const invoiceDate = (date) => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(new Date(date));
  const get = (type) => parts.find((part) => part.type === type)?.value || "";
  return `${get("year")}-${get("month")}-${get("day")}`;
};

function buildTaxLines(items, shippingCharge, shippingRate) {
  const issues = [];
  const lines = [];

  for (const item of items) {
    const hsn = String(item.hsn_code || "").trim();
    const rate = item.gst_rate === null || item.gst_rate === undefined || item.gst_rate === ""
      ? null : Number(item.gst_rate);
    const qty = Number(item.quantity || 0);
    // order_items.line_total is the exact amount captured when the order was placed.
    // unit_price * quantity can differ when prices are GST-exclusive.
    const storedLineTotal = item.line_total === null || item.line_total === undefined
      ? null : money(item.line_total);
    const baseValue = money(Number(item.unit_price || 0) * qty);
    const gross = storedLineTotal ?? baseValue;
    const hsnValid = /^\d{4}(?:\d{2}){0,2}$/.test(hsn);
    const rateValid = rate !== null && Number.isFinite(rate) && rate >= 0 && rate <= 40;

    if (!hsnValid) issues.push(`Add a valid 4, 6 or 8 digit HSN code for ${item.product_name}.`);
    if (!rateValid) issues.push(`Set a valid GST rate for ${item.product_name}.`);

    if (!rateValid) {
      // Keep the ordered product visible on the draft. Never invent a tax rate.
      lines.push({
        description: item.product_name, sku: item.sku || "", hsn_code: hsn,
        quantity: qty, unit_price: money(item.unit_price), gst_rate: null,
        tax_pending: true, price_includes_gst: Number(item.price_includes_gst ?? 1) === 1,
        gross_total: gross, taxable_value: null,
        cgst_rate: null, sgst_rate: null, igst_rate: null,
        cgst_amount: 0, sgst_amount: 0, igst_amount: 0,
        line_total: gross
      });
      continue;
    }

    const inclusive = Number(item.price_includes_gst ?? 1) === 1;
    const taxable = inclusive ? money(gross / (1 + rate / 100)) : baseValue;
    const tax = money(gross - taxable);
    lines.push({
      description: item.product_name, sku: item.sku || "", hsn_code: hsn,
      quantity: qty, unit_price: money(item.unit_price), gst_rate: rate,
      tax_pending: false, price_includes_gst: inclusive,
      gross_total: gross, taxable_value: taxable,
      cgst_rate: null, sgst_rate: null, igst_rate: null,
      cgst_amount: 0, sgst_amount: 0, igst_amount: 0,
      line_total: money(taxable + tax), _tax: tax
    });
  }

  if (shippingCharge > 0) {
    const rate = shippingRate === "" || shippingRate == null ? null : Number(shippingRate);
    const shippingSac = String(process.env.SELLER_SHIPPING_SAC_CODE || "").trim();
    const rateValid = rate !== null && Number.isFinite(rate) && rate >= 0 && rate <= 40;
    if (!rateValid) issues.push("Set the applicable GST rate for delivery/freight charges.");
    if (!/^\d{6}$/.test(shippingSac)) issues.push("Set the accountant-verified six-digit SAC code for delivery/freight charges.");

    if (!rateValid) {
      lines.push({
        description: "Delivery / freight charges", sku: "", hsn_code: shippingSac,
        quantity: 1, unit_price: shippingCharge, gst_rate: null, tax_pending: true,
        price_includes_gst: true, gross_total: shippingCharge, taxable_value: null,
        cgst_rate: null, sgst_rate: null, igst_rate: null,
        cgst_amount: 0, sgst_amount: 0, igst_amount: 0, line_total: shippingCharge
      });
    } else {
      const taxable = money(shippingCharge / (1 + rate / 100));
      lines.push({
        description: "Delivery / freight charges", sku: "", hsn_code: shippingSac,
        quantity: 1, unit_price: shippingCharge, gst_rate: rate,
        tax_pending: false, price_includes_gst: true, gross_total: shippingCharge,
        taxable_value: taxable, cgst_rate: null, sgst_rate: null, igst_rate: null,
        cgst_amount: 0, sgst_amount: 0, igst_amount: 0,
        line_total: shippingCharge, _tax: money(shippingCharge - taxable)
      });
    }
  }

  return { lines, issues };
}

function calculateInvoice({ order, items, seller, invoiceNumber, status, documentDate = new Date() }) {
  const issues = validateSellerConfig(seller);
  const shippingCharge = money(order.shipping_charge);
  const { lines, issues: itemIssues } = buildTaxLines(
    items, shippingCharge, process.env.SELLER_SHIPPING_GST_RATE
  );
  issues.push(...itemIssues);

  const placeOfSupply = String(order.customer_state || "").trim();
  if (!placeOfSupply) issues.push("Customer state is missing; confirm place of supply.");
  const normalizedPlace = placeOfSupply.toLowerCase().replace(/[^a-z0-9]/g, "");
  const isMaharashtra = ["maharashtra", "mh", "27"].includes(normalizedPlace);
  const isInterState = Boolean(placeOfSupply) && !isMaharashtra;

  let taxableTotal = 0, cgstTotal = 0, sgstTotal = 0, igstTotal = 0, grossTotal = 0;
  for (const line of lines) {
    const rate = Number(line.gst_rate || 0);
    const tax = Number(line._tax || 0);
    if (isInterState) {
      line.igst_rate = rate;
      line.igst_amount = tax;
    } else {
      line.cgst_rate = rate / 2;
      line.sgst_rate = rate / 2;
      line.cgst_amount = money(tax / 2);
      line.sgst_amount = money(tax - line.cgst_amount);
    }
    taxableTotal += line.taxable_value;
    cgstTotal += line.cgst_amount;
    sgstTotal += line.sgst_amount;
    igstTotal += line.igst_amount;
    grossTotal += line.line_total;
    delete line._tax;
  }
  const computedTotal = money(order.total_amount ?? grossTotal);
  const lineGrossTotal = money(grossTotal);
  const orderTotal = money(order.total_amount);
  if (Math.abs(lineGrossTotal - orderTotal) > 0.05) {
    issues.push("Invoice line totals do not reconcile with the order total. Review delivery charges, discounts and order adjustments.");
  }

  return {
    invoice_number: invoiceNumber,
    document_status: issues.length ? "draft" : status,
    is_tax_invoice: issues.length === 0,
    draft_reasons: issues,
    invoice_date: invoiceDate(documentDate),
    order_number: order.order_number,
    order_date: invoiceDate(order.created_at),
    seller,
    buyer: {
      name: order.address_name || order.customer_name || "Customer",
      email: order.customer_email || "",
      phone: order.address_mobile || order.customer_mobile || "",
      billing_address: order.billing_address || order.shipping_address || "",
      shipping_address: order.shipping_address || "",
      state: placeOfSupply,
      gstin: order.customer_gstin || ""
    },
    place_of_supply: placeOfSupply,
    reverse_charge: "No",
    payment_method: order.payment_method,
    payment_status: order.payment_status,
    lines,
    totals: {
      taxable_value: money(taxableTotal), cgst: money(cgstTotal),
      sgst: money(sgstTotal), igst: money(igstTotal),
      tax_total: money(cgstTotal + sgstTotal + igstTotal),
      grand_total: computedTotal, amount_due: money(Math.max(0, computedTotal - (order.payment_status === "paid" ? computedTotal : 0))),
      line_gross_total: lineGrossTotal
    },
    amount_in_words: numberToIndianWords(computedTotal),
    declaration: "We declare that this invoice shows the actual price of the goods described and that all particulars are true and correct."
  };
}

function numberToIndianWords(value) {
  const ones = ["Zero","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"];
  const tens = ["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"];
  const two = (n) => n < 20 ? ones[n] : `${tens[Math.floor(n / 10)]}${n % 10 ? ` ${ones[n % 10]}` : ""}`;
  const underThousand = (n) => `${n >= 100 ? `${ones[Math.floor(n / 100)]} Hundred ` : ""}${n % 100 ? two(n % 100) : ""}`.trim();
  let n = Math.round(Number(value || 0) * 100) / 100;
  const rupees = Math.floor(n);
  const paise = Math.round((n - rupees) * 100);
  if (rupees === 0 && paise === 0) return "Rupees Zero Only";
  let rem = rupees;
  const parts = [];
  for (const [unit, size] of [["Crore", 10000000], ["Lakh", 100000], ["Thousand", 1000]]) {
    const count = Math.floor(rem / size);
    if (count) parts.push(`${underThousand(count)} ${unit}`);
    rem %= size;
  }
  if (rem) parts.push(underThousand(rem));
  return `Rupees ${parts.join(" ")}${paise ? ` and Paise ${two(paise)}` : ""} Only`;
}

function makeDraftNumber(orderNumber) {
  return `DRAFT-${String(orderNumber).replace(/[^A-Za-z0-9-]/g, "").slice(-24)}`;
}

module.exports = { calculateInvoice, financialYear, makeDraftNumber, money };