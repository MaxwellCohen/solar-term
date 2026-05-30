const BASE64 =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

/** Decode standard base64 without relying on Node or atob. */
export function decodeBase64(input: string): Uint8Array {
  const cleaned = input.replace(/[^A-Za-z0-9+/=]/g, "");
  if (cleaned.length % 4 === 1) {
    throw new Error("Invalid base64");
  }

  const padding = cleaned.endsWith("==") ? 2 : cleaned.endsWith("=") ? 1 : 0;
  const outLen = (cleaned.length * 3) / 4 - padding;
  const out = new Uint8Array(outLen);

  let buffer = 0;
  let bits = 0;
  let index = 0;

  for (const char of cleaned) {
    if (char === "=") break;
    const value = BASE64.indexOf(char);
    if (value < 0) continue;
    buffer = (buffer << 6) | value;
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      out[index++] = (buffer >> bits) & 0xff;
    }
  }

  return out;
}
