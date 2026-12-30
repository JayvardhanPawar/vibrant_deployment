const MAX_IMAGE_BYTES = 2 * 1024 * 1024;
const REVISION = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
const TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const allowedDimensions = (w, h) => Number.isInteger(w) && Number.isInteger(h) &&
  w > 0 && h > 0 && w <= 5000 && h <= 5000 && w * h <= 16000000;

function safeLink(raw) {
  if (typeof raw !== "string") return null;
  const value = raw.trim();
  if (!value) return "";
  if (value.length > 1000 || /[\s\\\x00-\x1f\x7f]/.test(value)) return null;
  try {
    if (value.startsWith("/") && !value.startsWith("//")) {
      const url = new URL(value, "https://example.invalid");
      return url.origin === "https://example.invalid" ? value : null;
    }
    if (!/^https:\/\//i.test(value)) return null;
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname && !url.username && !url.password
      ? url.href.length <= 1000 ? url.href : null : null;
  } catch { return null; }
}

function jpegDimensions(b) {
  if (b.length < 16 || b[0] !== 255 || b[1] !== 216 ||
    b[b.length - 2] !== 255 || b[b.length - 1] !== 217) return null;
  let i = 2, dims = null;
  while (i < b.length - 2) {
    if (b[i++] !== 255) return null;
    while (i < b.length && b[i] === 255) i++;
    const marker = b[i++];
    if (marker === 0xda) return dims; // image data follows the scan header
    if (marker === 0xd9) break;
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue;
    if (i + 2 > b.length) return null;
    const len = b.readUInt16BE(i);
    if (len < 2 || i + len > b.length) return null;
    if ([0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf].includes(marker)) {
      if (len < 8) return null;
      dims = [b.readUInt16BE(i + 5), b.readUInt16BE(i + 3)];
    }
    i += len;
  }
  return null;
}
function webpDimensions(b) {
  if (b.length < 30 || b.toString("ascii",0,4) !== "RIFF" ||
      b.toString("ascii",8,12) !== "WEBP" || b.readUInt32LE(4) + 8 !== b.length) return null;
  const format = b.toString("ascii",12,16);
  const len = b.readUInt32LE(16);
  if (20 + len > b.length) return null;
  if (format === "VP8X" && len >= 10) return [1 + b.readUIntLE(24,3), 1 + b.readUIntLE(27,3)];
  if (format === "VP8L" && len >= 5 && b[20] === 0x2f) {
    const bits = b.readUInt32LE(21);
    return [1 + (bits & 0x3fff), 1 + ((bits >>> 14) & 0x3fff)];
  }
  if (format === "VP8 " && len >= 10 && b[23] === 0x9d && b[24] === 1 && b[25] === 0x2a)
    return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  return null;
}
// Header/dimension checks; raster bytes are served with a derived MIME type,
// never a caller-supplied type or filename. Browsers decode the actual image.
function inspectImage(b) {
  if (!Buffer.isBuffer(b) || b.length > MAX_IMAGE_BYTES || b.length < 20) return null;
  let type, dims;
  if (b.length >= 45 && b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])) &&
      b.readUInt32BE(8) === 13 && b.toString("ascii",12,16) === "IHDR" &&
      b.readUInt32BE(b.length-12) === 0 && b.toString("ascii",b.length-8,b.length-4) === "IEND") {
    type = "image/png"; dims = [b.readUInt32BE(16), b.readUInt32BE(20)];
  } else if (b[0] === 255 && b[1] === 216) {
    type = "image/jpeg"; dims = jpegDimensions(b);
  } else {
    type = "image/webp"; dims = webpDimensions(b);
  }
  return dims && allowedDimensions(...dims) ? {type, width:dims[0],height:dims[1]} : null;
}
function validateSettings(body) {
  if (!body || !["0","1"].includes(body.enabled) ||
      typeof body.alt_text !== "string" || !REVISION.test(body.revision || "") ||
      typeof body.target_url !== "string") return null;
  if (Object.keys(body).some(k => !["enabled","alt_text","revision","target_url"].includes(k))) return null;
  const alt = body.alt_text.trim();
  const target = safeLink(body.target_url);
  if (!alt || alt.length > 180 || /[\x00-\x1f\x7f]/.test(alt) || target === null) return null;
  return { enabled:body.enabled === "1", alt_text:alt, target_url:target, revision:body.revision.toLowerCase() };
}
module.exports = { MAX_IMAGE_BYTES, REVISION, TYPES, safeLink, inspectImage, validateSettings };

const PAGE_TARGETS = new Set(["home","about","products","product_detail","contact","specific_product"]);
const PRODUCT_PATH = /^\/products\/[a-zA-Z0-9_-]{1,100}$/;
function classifyPage(raw) {
  if (typeof raw !== "string" || raw.length > 120 || !raw.startsWith("/")) return null;
  const path = raw.replace(/\/+$/, "") || "/";
  if (path === "/") return {page:"home",path};
  if (["/about","/about-us","/aboutus"].includes(path.toLowerCase())) return {page:"about",path};
  if (path.toLowerCase() === "/products") return {page:"products",path};
  if (PRODUCT_PATH.test(path)) return {page:"product_detail",path};
  if (path.toLowerCase() === "/contact") return {page:"contact",path};
  return null;
}
function istToUtc(raw) {
  if (raw === "") return null;
  if (typeof raw !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(raw) || Number(raw.slice(0,4)) < 2000 || Number(raw.slice(0,4)) > 2099) return undefined;
  const d = new Date(raw + ":00+05:30");
  if (!Number.isFinite(d.getTime())) return undefined;
  const back = new Date(d.getTime()+330*60000).toISOString().slice(0,16);
  if(back!==raw) return undefined;
  return d.toISOString().slice(0,19).replace("T"," ");
}
function validBannerId(raw) {
  return typeof raw === "string" && /^[1-9]\d{0,9}$/.test(raw) && Number(raw)<=4294967295;
}
function validateBanner(body, creating=false) {
  if(!body || Object.keys(body).some(k=>!["name","page_target","target_path","delay_seconds","starts_at","ends_at","enabled","alt_text","target_url","revision"].includes(k))) return null;
  if (!creating && (typeof body.revision !== "string" || !REVISION.test(body.revision))) return null;
  if (creating && body.revision !== undefined && body.revision !== "") return null;
  const fields = validateSettings({enabled:body.enabled,alt_text:body.alt_text,target_url:body.target_url,
    revision:creating?"00000000-0000-0000-0000-000000000000":body.revision});
  if(!fields || typeof body.name!=="string" || !body.name.trim() || body.name.trim().length>100 ||
    /[\x00-\x1f\x7f]/.test(body.name) || !PAGE_TARGETS.has(body.page_target) ||
    typeof body.delay_seconds!=="string" || !/^\d{1,3}$/.test(body.delay_seconds) || Number(body.delay_seconds)>300) return null;
  const path=body.target_path;
  if(typeof path!=="string" || (body.page_target==="specific_product" ? !PRODUCT_PATH.test(path) : path!=="")) return null;
  const start=istToUtc(body.starts_at),end=istToUtc(body.ends_at);
  if(start===undefined || end===undefined || (start && end && start>=end)) return null;
  return {...fields,name:body.name.trim(),page_target:body.page_target,target_path:path,
    delay_seconds:Number(body.delay_seconds),starts_at_utc:start,ends_at_utc:end};
}
Object.assign(module.exports,{PAGE_TARGETS,PRODUCT_PATH,classifyPage,istToUtc,validBannerId,validateBanner});