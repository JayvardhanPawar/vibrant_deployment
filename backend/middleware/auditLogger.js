const crypto = require("node:crypto");
const db = require("../db");
const { clientIp, createLimiter } = require("../services/adminSecurity");
const safety = require("../services/auditSafety");

// Bounded best-effort queue for normal activity and denied API calls.
// Administrator changes themselves are logged synchronously in their DB transaction.
const queue = [];
let running = 0, warnedAt = 0;
const deniedLimiter = createLimiter({windowMs:60000,maxKeys:10000});
function enqueue(task) {
  if(queue.length>=500) {
    if(Date.now()-warnedAt>60000){warnedAt=Date.now();console.error("Audit queue saturated; some non-critical events were dropped");}
    return;
  }
  queue.push(task); drain();
}
function drain() {
  while(running<2&&queue.length) {
    const task=queue.shift(); running++;
    Promise.resolve().then(task).catch(error=>console.error("Audit write failed:",error.code||error.name))
      .finally(()=>{running--;drain();});
  }
}
async function snapshot(rule, key) {
  const target=safety.snapshots[rule.snapshot];
  if(!target||!safety.numericId(key))return null;
  const [table,column,fields]=target;
  try{
    const [rows]=await db.query(`SELECT ${fields.map(f=>"\x60"+f+"\x60").join(",")} FROM \`${table}\` WHERE \`${column}\`=? ORDER BY id DESC LIMIT 1`,[key]);
    return safety.safeValues(rows[0]);
  }catch(error){console.error("Audit snapshot unavailable:",table,error.code||error.name);return null;}
}
async function inventoryBefore(rule) {
  if (!safety.numericId(rule.id)) return [];
  const source=rule.action==="inspected"?"product_return_items":
    ["status_changed","cancellation_reviewed"].includes(rule.action)&&rule.entity==="order"?"order_items":null;
  if(!source)return [];
  const key=source==="product_return_items"?"return_id":"order_id";
  try{
    const [rows]=await db.query(`SELECT DISTINCT p.id,p.stock_quantity FROM products p INNER JOIN ${source} i ON i.product_id=p.id WHERE i.${key}=? LIMIT 100`,[rule.id]);
    return rows.filter(row=>safety.numericId(row.id)&&Number.isFinite(Number(row.stock_quantity)));
  }catch(error){console.error("Audit inventory snapshot unavailable:",error.code||error.name);return [];}
}
async function inventoryEvents(previous, who, requestId, ip) {
  for(const row of previous){
    const [rows]=await db.query("SELECT stock_quantity FROM products WHERE id=? LIMIT 1",[row.id]);
    if(!rows.length)continue;
    const old=Number(row.stock_quantity),next=Number(rows[0].stock_quantity);
    if(!Number.isFinite(next)||old===next)continue;
    const action=next<old?"stock_reduced":"stock_increased";
    await db.query(
      `INSERT INTO audit_logs (module,entity_type,entity_id,action,actor_type,actor_id,actor_name,description,old_values,new_values,metadata,ip_address,request_id)
       VALUES ('inventory','product_stock',?,?,?,?,?,?,?,?,?,?,?)`,
      [String(row.id),action,who.type,who.id,who.name,`Product stock changed #${row.id}`,
       JSON.stringify({stock_quantity:old}),JSON.stringify({stock_quantity:next}),JSON.stringify({source:"advisory_stock_snapshot",outcome:"success"}),ip,requestId]);
  }
}
function actor(req) {
  if(req.admin?.id!=null)return {type:"admin",id:safety.numericId(req.admin.id),name:safety.username(req.admin.username)||"Admin"};
  if(req.deliveryStaff?.id!=null)return {type:"delivery",id:safety.numericId(req.deliveryStaff.id),name:`Delivery staff #${req.deliveryStaff.id}`};
  if(req.customerId!=null)return {type:"customer",id:safety.numericId(req.customerId),name:`Customer #${req.customerId}`};
  return {type:"system",id:null,name:"System / unauthenticated"};
}
function returnedId(payload) {
  if(!payload||typeof payload!=="object")return null;
  const data=payload.data&&typeof payload.data==="object"?payload.data:payload;
  const candidates=[data.collection_id,data.refund_id,data.return_id,data.id,data.insertId,data.order_id,data.orderId,data.order?.id,data.product?.id,data.staff?.id,data.admin?.id,data.customer?.id];
  return candidates.map(safety.numericId).find(Boolean)||null;
}
module.exports = function auditLogger(req,res,next) {
  const rule=safety.classifyRequest(req.originalUrl||req.url||"",req.method);
  if(!rule)return next();
  req.auditRequestId=crypto.randomUUID();
  res.setHeader("X-Request-ID",req.auditRequestId);
  const started=Date.now();
  const method=String(req.method).toUpperCase();
  const read=["GET","HEAD"].includes(method);
  let before=null,stockBefore=[],captured=false,responseSuccess=true,responseId=null,loginActor=null;
  const originalJson=res.json.bind(res);
  res.json=function(payload){
    // Keep only success indicator and a numeric business ID; never retain the payload.
    responseSuccess=payload?.success!==false&&!payload?.error;
    responseId=returnedId(payload);
    if(rule.module==="authentication"&&rule.action==="login"&&rule.entity==="delivery_staff"&&responseSuccess&&safety.numericId(payload?.staff?.id)){
      loginActor={type:"delivery",id:safety.numericId(payload.staff.id),name:`Delivery staff #${payload.staff.id}`};
    }
    return originalJson(payload);
  };
  req.captureAuthorizedAudit=async()=>{
    if(captured||read||!req.adminAuthorized||!req.admin||rule.explicit)return;
    captured=true;
    [before,stockBefore]=await Promise.all([snapshot(rule,rule.id),inventoryBefore(rule)]);
  };
  res.once("finish",()=>{
    const status=Number(res.statusCode||0),successful=status>=200&&status<400&&responseSuccess;
    const who=successful&&loginActor?loginActor:actor(req);
    // Avoid public traffic and routine session polling. Denied access attempts
    // still create security records (bounded per client to resist log flooding).
    if(successful&&(
      (rule.module==="authentication"&&rule.action==="session_checked")||
      (rule.module==="audit_logs"&&read)||req.auditExplicit||
      (rule.explicit&&rule.module==="customers"&&!read)||
      (read&&who.type==="system")||
      rule.action==="unknown_endpoint"))return;
    if(!successful&&who.type==="system"&&!deniedLimiter.consume([{key:clientIp(req),limit:30}]).allowed)return;
    if(successful&&rule.module==="payments"&&rule.entity==="webhook")return; // gateway may acknowledge non-payment events
    const entityId=rule.id||responseId||who.id||`request-${req.auditRequestId}`;
    const action=successful?rule.action:req.auditReason==="permission_denied"?"permission_denied":req.auditReason==="origin_denied"?"origin_denied":`failed_${rule.action}`;
    const metadata=safety.sanitizeMetadata({
      method,outcome:successful?"success":"failed",status_code:status,duration_ms:Date.now()-started,source:"http_api",
      reason:req.auditReason,permission_module:req.auditPermission?.module,permission_action:req.auditPermission?.action
    });
    const requestId=req.auditRequestId, ip=clientIp(req);
    const allowedSnapshot=successful&&!read&&req.adminAuthorized&&!!req.admin&&!rule.explicit;
    // Failed/unauthorized requests never read or log entity snapshots.
    const oldValues=allowedSnapshot?before:null;
    enqueue(async()=>{
      const after=allowedSnapshot?await snapshot(rule,rule.id||responseId):null;
      await db.query(
        `INSERT INTO audit_logs
         (module,entity_type,entity_id,action,actor_type,actor_id,actor_name,description,
          old_values,new_values,metadata,ip_address,request_id)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)`,
        [rule.module,rule.entity,entityId,action,who.type,who.id,who.name,
          `${who.name} · ${action.replaceAll("_"," ")} · ${rule.entity} #${entityId}`.slice(0,500),
          oldValues?JSON.stringify(oldValues):null,after?JSON.stringify(after):read&&successful?JSON.stringify({access:"read"}):null,
          JSON.stringify(metadata),ip,requestId]
      );
      if(allowedSnapshot&&stockBefore.length)await inventoryEvents(stockBefore,who,requestId,ip);
    });
  });
  return next();
};
