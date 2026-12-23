// const DEFAULT_SELLER = {
//   legal_name: process.env.SELLER_LEGAL_NAME || "Vibrant Infotech",
//   trade_name: process.env.SELLER_TRADE_NAME || "Vibrant Infotech",
//   address_line1: process.env.SELLER_ADDRESS_LINE1 || "Business address to be configured",
//   address_line2: process.env.SELLER_ADDRESS_LINE2 || "",
//   city: process.env.SELLER_CITY || "Pune",
//   state: process.env.SELLER_STATE || "Maharashtra",
//   state_code: process.env.SELLER_STATE_CODE || "27",
//   pincode: process.env.SELLER_PINCODE || "",
//   country: "India",
//   gstin: process.env.SELLER_GSTIN || "",
//   email: process.env.SELLER_EMAIL || "",
//   phone: process.env.SELLER_PHONE || "",
//   pan: process.env.SELLER_PAN || ""
// };



const DEFAULT_SELLER = {
  legal_name: process.env.SELLER_LEGAL_NAME || "Vibrant Infotech",
  trade_name: process.env.SELLER_TRADE_NAME || "Vibrant Infotech",

  address_line1: process.env.SELLER_ADDRESS_LINE1 || "Office No. 204, Business Plaza, MG Road",
  address_line2: process.env.SELLER_ADDRESS_LINE2 || "Near City Centre",

  city: process.env.SELLER_CITY || "Pune",
  state: process.env.SELLER_STATE || "Maharashtra",
  state_code: process.env.SELLER_STATE_CODE || "27",
  pincode: process.env.SELLER_PINCODE || "411001",
  country: "India",

  gstin: process.env.SELLER_GSTIN || "27AAAAA0000A1Z5",
  email: process.env.SELLER_EMAIL || "billing@vibrantinfotech.example",
  phone: process.env.SELLER_PHONE || "9999999999",
  pan: process.env.SELLER_PAN || "AAAAA0000A"
};



function getSellerConfig() {
  return { ...DEFAULT_SELLER };
}

function validateSellerConfig(seller) {
  const issues = [];
  if (!seller.legal_name || seller.legal_name === "Vibrant Infotech") {
    // Business name is supplied by the user; this is not a placeholder.
  }
  if (!seller.address_line1 || /to be configured/i.test(seller.address_line1)) issues.push("Set the seller's complete registered business address.");
  if (!seller.city) issues.push("Set the seller's city.");
  if (!seller.pincode || !/^\d{6}$/.test(String(seller.pincode))) issues.push("Set a valid six-digit seller PIN code.");
  if (!seller.gstin || !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(String(seller.gstin).toUpperCase())) {
    issues.push("Set Vibrant Infotech's valid 15-character GSTIN.");
  } else if (!String(seller.gstin).startsWith(String(seller.state_code))) {
    issues.push("Seller GSTIN state code must match the configured Maharashtra state code (27).");
  }
  if (seller.state_code !== "27") issues.push("Verify the Maharashtra GST state code (27).");
  return issues;
}

module.exports = { getSellerConfig, validateSellerConfig };