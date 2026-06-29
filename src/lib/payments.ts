// Sandbox-only payment helpers. Nothing here touches a real processor —
// we just generate plausible-looking fake references for the demo.

function alnum(len: number) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < len; i++)
    s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

function digits(len: number) {
  let s = "";
  for (let i = 0; i < len; i++) s += Math.floor(Math.random() * 10);
  return s;
}

export function makeReference(gateway: string): string {
  switch (gateway) {
    case "bkash":
      return alnum(10); // bKash-style 10-char TrxID
    case "nagad":
      return "NGD" + digits(9);
    case "card":
      return "AUTH-" + digits(6);
    default:
      return "COD-" + digits(6);
  }
}

export function makeOrderNumber(sequence: number): string {
  const yymm = new Date().toISOString().slice(2, 7).replace("-", "");
  return `ABR-${yymm}-${String(sequence).padStart(4, "0")}`;
}

export const VALID_GATEWAYS = ["bkash", "nagad", "card", "cod"] as const;
