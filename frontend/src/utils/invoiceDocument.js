function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}

const money = (value) => `₹${Number(value || 0).toLocaleString("en-IN", {
  minimumFractionDigits: 2, maximumFractionDigits: 2
})}`;

const styles = `
@page{size:A4;margin:9mm}
*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:"Segoe UI",Arial,sans-serif;color:#1f2733;font-size:11px;line-height:1.45;margin:0;background:#fff}
.sheet{max-width:192mm;margin:auto;border:1.5px solid #273444;border-top:6px solid #a91527}

.top{display:flex;justify-content:space-between;align-items:stretch;border-bottom:1.5px solid #273444}
.top>div{padding:14px}
.top>div:first-child{flex:1}
.brand{font-size:22px;font-weight:800;color:#a91527;margin-bottom:4px;line-height:1.2}
.muted{color:#667085}
.doc{text-align:right;min-width:62mm;background:#fbf1f2;border-left:1px solid #c5ccd6}
.doc h1{font-size:21px;margin:0 0 6px;letter-spacing:2px;color:#a91527}
.doc b{display:block;font-size:13px}

.status{padding:7px 12px;border-bottom:1px solid #c5ccd6;background:#eef7f0;color:#17603a;font-weight:700;text-align:center;letter-spacing:.5px}
.status.draft{background:#fff7e8;color:#92400e;letter-spacing:0}

.grid{display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #c5ccd6}
.panel{padding:0 10px 10px;overflow-wrap:anywhere}
.panel+.panel{border-left:1px solid #c5ccd6}
.panel h3{margin:0 -10px 8px;padding:6px 10px;font-size:10px;letter-spacing:.8px;text-transform:uppercase;background:#eef1f5;border-bottom:1px solid #c5ccd6;color:#273444}
.panel strong{font-size:13px}

.meta{display:grid;grid-template-columns:repeat(3,1fr)}
.meta div{padding:8px 10px;overflow-wrap:anywhere}
.meta div+div{border-left:1px solid #c5ccd6}
.meta small{display:block;color:#667085;text-transform:uppercase;font-size:9px;font-weight:700;letter-spacing:.5px}
.meta b{display:block;margin-top:2px;font-size:11.5px}

table{width:100%;border-collapse:collapse}
thead{display:table-header-group}
tr{page-break-inside:avoid}
.items{font-size:10px}
.items th{background:#273444;color:#fff;padding:8px 4px;font-size:9px;text-transform:uppercase;text-align:center;vertical-align:middle;border:1px solid #4a5868}
.items td{padding:7px 4px;border:1px solid #c5ccd6;vertical-align:top}
.items th:first-child,.items td:first-child{border-left:0}
.items th:last-child,.items td:last-child{border-right:0}
.items tbody tr:nth-child(even){background:#f7f8fa}
.items small{color:#667085}
.num{text-align:right;white-space:nowrap}
.center{text-align:center}

.summary{display:flex;align-items:stretch;border-top:1px solid #c5ccd6;border-bottom:1.5px solid #273444;page-break-inside:avoid}
.notes{flex:1;min-width:0}
.note{padding:10px 12px}
.note+.note{border-top:1px solid #c5ccd6}
.note ul{margin:5px 0 0;padding-left:16px}
.totals{width:44%;align-self:flex-start;border-left:1px solid #c5ccd6}
.totals td{padding:6px 10px;border-bottom:1px solid #c5ccd6}
.totals td:first-child{background:#f4f6f8;font-weight:600}
.totals .grand td{background:#a91527;color:#fff;font-size:14px;font-weight:800;border-bottom-color:#a91527}
.totals tr:last-child td{font-weight:800;font-size:12px}

.sign{display:flex;justify-content:flex-end;page-break-inside:avoid}
.sign div{width:44%;padding:48px 10px 10px;text-align:center;border-left:1px solid #c5ccd6;font-weight:600}
footer{padding:7px 10px;text-align:center;color:#667085;font-size:9px;border-top:1px solid #c5ccd6;background:#f4f6f8}
`;

export function buildInvoiceHtml(invoice) {
  const seller = invoice.seller || {};
  const buyer = invoice.buyer || {};
  const rows = (invoice.lines || []).map((line, index) => `
    <tr>
      <td class="center">${index + 1}</td>
      <td><b>${escapeHtml(line.description)}</b>${line.sku ? `<br><small>SKU: ${escapeHtml(line.sku)}</small>` : ""}</td>
      <td>${escapeHtml(line.hsn_code || "—")}</td>
      <td class="center">${Number(line.quantity || 0)}</td>
      <td class="num">${line.tax_pending ? "Pending" : `${Number(line.gst_rate || 0)}%`}</td>
      <td class="num">${line.tax_pending ? "Pending" : money(line.taxable_value)}</td>
      <td class="num">${line.tax_pending ? "—" : money(line.cgst_amount)}</td>
      <td class="num">${line.tax_pending ? "—" : money(line.sgst_amount)}</td>
      <td class="num">${line.tax_pending ? "—" : money(line.igst_amount)}</td>
      <td class="num"><b>${money(line.line_total)}</b></td>
    </tr>`).join("");
  const totals = invoice.totals || {};
  const address = [seller.address_line1, seller.address_line2, seller.city, seller.state, seller.pincode, seller.country].filter(Boolean).join(", ");
  return `<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(invoice.invoice_number)}</title><style>${styles}</style></head><body>
  <main class="sheet">
    <header class="top"><div><div class="brand">${escapeHtml(seller.legal_name || "Vibrant Infotech")}</div>
      <div>${escapeHtml(address)}</div><div>GSTIN: ${escapeHtml(seller.gstin || "NOT CONFIGURED")}</div>
      <div>${escapeHtml(seller.phone || "")} ${escapeHtml(seller.email || "")}</div></div>
      <div class="doc"><h1>TAX INVOICE</h1><b>${escapeHtml(invoice.invoice_number)}</b><div class="muted">Original for recipient</div></div></header>
    ${invoice.document_status === "draft" ? `<div class="status draft">DRAFT — NOT A VALID TAX INVOICE. Complete the seller GSTIN/address and verified HSN/GST/SAC configuration before issuing. Lines marked Pending retain the order amount but have no assumed tax calculation.</div>` : `<div class="status">ISSUED TAX INVOICE</div>`}
    <section class="grid">
      <div class="panel"><h3>Bill To</h3><strong>${escapeHtml(buyer.name || "Customer")}</strong><div>${escapeHtml(buyer.billing_address || "—")}</div><div>Phone: ${escapeHtml(buyer.phone || "—")}</div><div>Email: ${escapeHtml(buyer.email || "—")}</div>${buyer.gstin ? `<div>GSTIN: ${escapeHtml(buyer.gstin)}</div>` : ""}</div>
      <div class="panel"><h3>Ship To</h3><strong>${escapeHtml(buyer.name || "Customer")}</strong><div>${escapeHtml(buyer.shipping_address || "—")}</div><div>Place of Supply: ${escapeHtml(invoice.place_of_supply || "—")}</div><div>Reverse Charge: ${escapeHtml(invoice.reverse_charge || "No")}</div></div>
    </section>
    <section class="meta">
      <div><small>Invoice Date</small><b>${escapeHtml(invoice.invoice_date)}</b></div>
      <div><small>Order Reference</small><b>${escapeHtml(invoice.order_number)}</b></div>
      <div><small>Payment</small><b>${escapeHtml(invoice.payment_method)} · ${escapeHtml(invoice.payment_status)}</b></div>
    </section>
    <table class="items"><thead><tr><th>#</th><th>Product / Service</th><th>HSN/SAC</th><th>Qty</th><th>GST</th><th>Taxable Value</th><th>CGST</th><th>SGST</th><th>IGST</th><th>Total</th></tr></thead><tbody>${rows || `<tr><td colspan="10">No products were found for this order. Check the order_items records.</td></tr>`}</tbody></table>
    <section class="summary">
      <div class="notes">
        <div class="note"><b>Amount in words:</b> ${escapeHtml(invoice.amount_in_words || "—")}<br><b>Declaration:</b> ${escapeHtml(invoice.declaration || "")}</div>
        ${invoice.draft_reasons?.length ? `<div class="note"><b>Pending accounting setup:</b><ul>${invoice.draft_reasons.map((reason) => `<li>${escapeHtml(reason)}</li>`).join("")}</ul></div>` : ""}
      </div>
      <table class="totals">
        <tr><td>Taxable Value</td><td class="num">${money(totals.taxable_value)}</td></tr>
        <tr><td>CGST</td><td class="num">${money(totals.cgst)}</td></tr>
        <tr><td>SGST</td><td class="num">${money(totals.sgst)}</td></tr>
        <tr><td>IGST</td><td class="num">${money(totals.igst)}</td></tr>
        <tr><td>Total Tax</td><td class="num">${money(totals.tax_total)}</td></tr>
        <tr class="grand"><td>Invoice Total</td><td class="num">${money(totals.grand_total)}</td></tr>
        <tr><td>Amount Due</td><td class="num">${money(totals.amount_due)}</td></tr>
      </table>
    </section>
    <div class="sign"><div>For ${escapeHtml(seller.legal_name || "Vibrant Infotech")}<br>Authorised Signatory</div></div>
    <footer>This document is generated from the order record. Preserve this invoice number and snapshot for accounting records.</footer>
  </main><script>window.onload=()=>{window.focus();window.print();};</script></body></html>`;
}

export function printInvoice(invoice, targetWindow = null) {
  const win = targetWindow || window.open("", "_blank");
  if (!win) throw new Error("Allow pop-ups to print or save the invoice.");
  win.document.open();
  win.document.write(buildInvoiceHtml(invoice));
  win.document.close();
}