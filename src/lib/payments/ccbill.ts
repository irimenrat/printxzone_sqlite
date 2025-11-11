import crypto from "crypto";
export function verifyCCBillSignature(params: Record<string,string>) {
  const salt = process.env.CCBILL_SALT || "";
  const order = ["subscription_id","eventType","eventTime"]; // placeholder
  const payload = order.map(k => params[k] || "").join("");
  const sig = crypto.createHash("md5").update(payload + salt).digest("hex");
  return sig === params["x-signature"];
}
