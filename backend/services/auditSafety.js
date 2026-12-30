// Audit values are explicit typed allowlists. Free text, full request bodies,
// payment references, secrets and customer contact data are never copied.
const code = (v, max = 80) => typeof v === "string" && v.length <= max && /^[a-zA-Z0-9_ -]+$/.test(v) ? v : null;
const numericId = v => /^\d{1,20}$/.test(String(v ?? "")) ? String(v) : null;
const recordId = v => numericId(v) || (typeof v === "string" && /^request-[a-f0-9-]{36}$/i.test(v) ? v : null);
const amount = v => /^(?:\d{1,12})(?:\.\d{1,2})?$/.test(String(v ?? "")) ? String(v) : null;
const timestamp = v => v instanceof Date && Number.isFinite(v.getTime()) ? v.toISOString() :
  typeof v === "string" && /^\d{4}-\d\d-\d\d(?:[T ]\d\d:\d\d:\d\d(?:\.\d{1,6})?(?:Z|[+-]\d\d:\d\d)?)?$/.test(v) ? v : null;
const username = v => typeof v === "string" && /^[A-Za-z0-9._@-]{3,80}$/.test(v) ? v : null;
const docNumber = v => typeof v === "string" && /^[A-Za-z0-9/_-]{1,80}$/.test(v) ? v : null;
const IDS = ["id","order_id","order_item_id","product_id","customer_id","payment_id","delivery_staff_id","return_id","replacement_delivery_staff_id"];
const NUMBERS = ["amount","total_amount","subtotal","shipping_charge","refund_amount","price","mrp","stock_quantity","quantity","unit_price","line_total","delivery_total","gst_rate","tax_total","grand_total"];
const STATES = ["role","status","order_status","shipping_status","payment_method","payment_status","collection_status","collection_method","return_status","request_type","replacement_status","refund_status","refund_method","inspection_result","request_status","document_status","quote_status","old_status","new_status"];
const FLAGS = ["is_active","is_published","is_replacement","refund_enabled","replacement_enabled","can_view","can_create","can_edit","can_delete","password_changed","username_changed"];
const DATES = ["created_at","updated_at","issued_at","verified_at","rejected_at","completed_at","delivered_at","shipped_at","generated_at","submitted_at"];
function plain(value) {
  if (typeof value === "string") {
    if (value.length > 50000) return null;
    try { value = JSON.parse(value); } catch { return null; }
  }
  return value && typeof value === "object" && !Array.isArray(value) ? value : null;
}
function safeValues(value, adminAccount = false) {
  value = plain(value);
  if (!value) return null;
  const out = {};
  for (const key of IDS) { const v = numericId(value[key]); if(v !== null) out[key] = v; }
  for (const key of NUMBERS) { const v = amount(value[key]); if(v !== null) out[key] = v; }
  for (const key of STATES) { const v = code(value[key],50); if(v !== null && /^[a-z][a-z_]*$/i.test(v)) out[key] = v; }
  for (const key of FLAGS) if ([true,false,0,1,"0","1"].includes(value[key])) out[key] = [true,1,"1"].includes(value[key]);
  for (const key of DATES) { const v=timestamp(value[key]); if(v!==null) out[key]=v; }
  for (const key of ["order_number","invoice_number","challan_number","return_number"]) {
    const v=docNumber(value[key]); if(v!==null) out[key]=v;
  }
  if (adminAccount) {
    const name = username(value.username); if(name) out.username=name;
    if (Array.isArray(value.permissions)) out.permissions=value.permissions.slice(0,100).flatMap(row => {
      const key=code(row?.module_key,60);
      if (!key || !/^[a-z][a-z0-9_]*$/.test(key)) return [];
      const item={module_key:key};
      for(const flag of ["can_view","can_create","can_edit","can_delete"]) item[flag]=[true,1,"1"].includes(row[flag]);
      return [item];
    });
  }
  if (["read","write"].includes(value.access)) out.access=value.access;
  return Object.keys(out).length ? out : null;
}

const rule = (module,entity,action,id=null,snapshot=null,explicit=false) => ({module,entity,action,id,snapshot,explicit});
const snapshots = {
  product: ["products","id",["id","price","mrp","stock_quantity","is_published"]],
  order: ["orders","id",["id","order_number","order_status","shipping_status","payment_status","payment_method","total_amount","delivery_staff_id"]],
  return: ["product_returns","id",["id","order_id","request_type","return_status","inspection_result","replacement_status","delivery_staff_id","replacement_delivery_staff_id"]],
  refund: ["refunds","id",["id","order_id","payment_id","refund_amount","refund_status","refund_method"]],
  refundOrder: ["refunds","order_id",["id","order_id","payment_id","refund_amount","refund_status","refund_method"]],
  collection: ["cod_collections","id",["id","order_id","amount","collection_status","collection_method"]],
  staff: ["delivery_staff","id",["id","is_active"]],
  invoice: ["tax_invoices","order_id",["id","order_id","invoice_number","document_status"]],
  challan: ["delivery_challans","order_id",["id","order_id","challan_number"]]
};
function methodAction(method) { return method === "GET" || method === "HEAD" ? "viewed" : method === "POST" ? "created" : method === "DELETE" ? "deleted" : "updated"; }
function classifyRequest(rawPath, rawMethod) {
  const path=String(rawPath||"").split("?")[0].replace(/\/$/,"").toLowerCase();
  const method=String(rawMethod||"").toUpperCase();
  const read=["GET","HEAD"].includes(method), mutation=["POST","PUT","PATCH","DELETE"].includes(method);
  if(!read&&!mutation) return null;
  let m;
  if ((m=path.match(/^\/api\/admin\/(login|logout)$/))) return rule("authentication","session",m[1]);
  if (path === "/api/admin/me") return rule("authentication","session","session_checked");
  if (path === "/api/admin/audit-logs") return rule("audit_logs","audit_log","viewed");
  if (path === "/api/admin/homepage-banners" || path.startsWith("/api/admin/homepage-banners/")) return rule("homepage_banners","homepage_banner",methodAction(method),path.match(/^\/api\/admin\/homepage-banners\/([123])(?:\/|$)/)?.[1] || "0",null,true);
  if ((m=path.match(/^\/api\/admin\/admins(?:\/(\d{1,20}))?$/))) return rule("admin_management","admin",method === "DELETE"?"deactivated":methodAction(method),m[1],null,true);
  if(path === "/api/admin/modules") return rule("admin_management","module","viewed");
  if((m=path.match(/^\/api\/admin\/notifications(?:\/(\d{1,20})\/read|\/read-all)?$/))) return rule("notifications","notification",methodAction(method),m[1]);
  if(path === "/api/test-db") return rule("settings","health_check","viewed");
  if((m=path.match(/^\/api\/reports\/(summary|reconciliation)$/))) return rule("reports","report",m[1]==="reconciliation"?"reconciliation_viewed":"summary_viewed");
  if(path === "/api/orders/admin/delivery-staff-report") return rule("reports","delivery_staff_report","viewed");
  if((m=path.match(/^\/api\/orders\/admin\/returns(?:\/(\d{1,20})\/(review|create-replacement|assign|assign-replacement|inspection|replacement-tracking))?$/))) {
    const actions={review:"reviewed","create-replacement":"replacement_created",assign:"assigned","assign-replacement":"replacement_assigned",inspection:"inspected","replacement-tracking":"replacement_tracking_updated"};
    return rule("returns_replacements","return",actions[m[2]]||"viewed",m[1],m[1]?"return":null);
  }
  if(path === "/api/orders/admin/all") return rule("orders","order","viewed");
  if((m=path.match(/^\/api\/orders\/admin\/(\d{1,20})(?:\/(invoice|challan|quote|status|cancellation))?$/))) {
    const sub=m[2];
    if(sub==="invoice"||sub==="challan") return rule(sub==="invoice"?"invoices":"delivery_challans",sub==="invoice"?"tax_invoice":"delivery_challan",read?"viewed":"generated",m[1],sub);
    return rule("orders","order",sub==="status"?"status_changed":sub==="quote"?"quote_updated":sub==="cancellation"?"cancellation_reviewed":methodAction(method),m[1],"order");
  }
  if((m=path.match(/^\/api\/delivery\/admin\/staff(?:\/(\d{1,20})(?:\/status)?)?$/))) return rule("delivery_staff","delivery_staff",methodAction(method),m[1],"staff");
  if((m=path.match(/^\/api\/delivery\/admin\/collections(?:\/(\d{1,20})\/(verify|reject))?$/))) return rule("payments_cod","cod_collection",m[2]==="verify"?"verified":m[2]==="reject"?"rejected":"viewed",m[1],"collection");
  if((m=path.match(/^\/api\/delivery\/admin\/orders\/(\d{1,20})\/(assign|refund)$/))) return m[2]==="assign"?rule("orders","order","assigned",m[1],"order"):rule("refunds","refund",read?"viewed":"refund_initiated",m[1],"refundOrder");
  if((m=path.match(/^\/api\/delivery\/admin\/refunds\/(\d{1,20})\/(status|retry)$/))) return rule("refunds","refund",m[2]==="retry"?"refund_retried":"refund_status_changed",m[1],"refund");
  if((m=path.match(/^\/api\/(admin\/)?products(?:\/(\d{1,20})(?:\/(?:images?(?:\/\d{1,20})?|publish))?)?$/))) {
    if(read&&!m[1]) return null; // public catalogue traffic is not an admin audit event
    return rule("products","product",methodAction(method),m[2],"product");
  }
  if((m=path.match(/^\/api\/spec-templates(?:\/(\d{1,20}))?$/))) return rule("products","spec_template",methodAction(method),m[1]);
  if((m=path.match(/^\/api\/orders(?:\/(mine|\d{1,20})(?:\/(invoice|return|cancel|cancellation-request|quote-response))?)?$/))) {
    return rule("orders",m[2]==="invoice"?"tax_invoice":m[2]==="return"?"return":"order",m[2]==="return"?"return_requested":m[2]==="cancel"?"cancelled":m[2]==="cancellation-request"?"cancellation_requested":m[2]==="quote-response"?"quote_responded":methodAction(method),numericId(m[1]));
  }
  if((m=path.match(/^\/api\/payments\/razorpay\/orders\/(\d{1,20})\/(session|verify)$/))) return rule("payments","payment",m[2]==="verify"?"payment_verified":"checkout_session",m[1]);
  if(path === "/api/payments/razorpay/webhook") return rule("payments","webhook","webhook_received");
  if((m=path.match(/^\/api\/delivery\/(login|logout|forgot-password|reset-password|me|my-orders|my-returns|my-replacements)$/))) {
    return rule(["login","logout","forgot-password","reset-password"].includes(m[1])?"authentication":"delivery","delivery_staff",m[1].replaceAll("-","_"));
  }
  if((m=path.match(/^\/api\/delivery\/(orders|returns|replacements)\/(\d{1,20})\/(delivery-status|collection|upi-qr|status)$/))) return rule(m[3]==="collection"||m[3]==="upi-qr"?"payments_cod":"delivery",m[1]==="orders"?"order":m[1]==="returns"?"return":"replacement",m[3].replaceAll("-","_"),m[2]);
  if((m=path.match(/^\/api\/customer\/(login|register|logout|me|addresses(?:\/\d{1,20}(?:\/default)?)?|forgot-password|reset-password)$/))) return rule("customers","customer",m[1].split("/")[0],null,null,!["forgot-password","reset-password"].includes(m[1]));
  if (path === "/api/admin/promotions/banners" || path.startsWith("/api/admin/promotions/banners/")) return rule("promotions","page_promotion",methodAction(method),path.match(/^\/api\/admin\/promotions\/banners\/(\d+)(?:\/|$)/)?.[1] || "0",null,true);
  // A denied unknown admin API is still a security event, with no raw URL.
  if(path.startsWith("/api/admin/")||path.startsWith("/api/orders/admin/")||path.startsWith("/api/delivery/admin/")) return rule("authentication","admin_endpoint","unknown_endpoint");
  return null;
}
function sanitizeMetadata(value) {
  const raw=plain(value); if(!raw)return null;
  const result={};
  if(["GET","HEAD","POST","PUT","PATCH","DELETE"].includes(raw.method))result.method=raw.method;
  if(["success","failed"].includes(raw.outcome))result.outcome=raw.outcome;
  if(Number.isInteger(Number(raw.status_code))&&Number(raw.status_code)>=100&&Number(raw.status_code)<=599)result.status_code=Number(raw.status_code);
  if(Number.isFinite(Number(raw.duration_ms))&&Number(raw.duration_ms)>=0)result.duration_ms=Math.min(Number(raw.duration_ms),86400000);
  for(const name of ["source","reason","permission_module","permission_action"]) {
    const v=code(raw[name],60);if(v)result[name]=v;
  }
  return Object.keys(result).length?result:null;
}
function sanitizeAuditLog(row,master=false) {
  const module=code(row.module,60)||"system",entity=code(row.entity_type,80)||"record",action=code(row.action,80)||"event";
  const actorType=["admin","customer","delivery","system"].includes(row.actor_type)?row.actor_type:"system";
  const actorId=numericId(row.actor_id);
  const actorName=actorType==="admin"?(username(row.actor_name)||`Admin #${actorId||"unknown"}`):actorType==="customer"?`Customer #${actorId||"unknown"}`:actorType==="delivery"?`Delivery staff #${actorId||"unknown"}`:"System / unauthenticated";
  const entityId=recordId(row.entity_id)||"—";
  return {
    id:numericId(row.id)||String(row.id),module,entity_type:entity,entity_id:entityId,
    entity_label:module==="admin_management"?username(row.entity_label):null,
    action,actor_type:actorType,actor_id:actorId,actor_name:actorName,
    description:`${actorName} · ${action.replaceAll("_"," ")} · ${entity.replaceAll("_"," ")} #${entityId}`,
    old_values:safeValues(row.old_values,module==="admin_management"),
    new_values:safeValues(row.new_values,module==="admin_management"),
    metadata:sanitizeMetadata(row.metadata),
    ip_address:master&&typeof row.ip_address==="string"&&/^[0-9a-f.:]{1,45}$/i.test(row.ip_address)?row.ip_address:null,
    request_id:typeof row.request_id==="string"&&/^[a-f0-9-]{36}$/i.test(row.request_id)?row.request_id:null,
    created_at:timestamp(row.created_at)
  };
}
module.exports={safeValues,sanitizeMetadata,sanitizeAuditLog,classifyRequest,snapshots,numericId,recordId,username};
