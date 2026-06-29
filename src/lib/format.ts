// Currency is locked to Bangladeshi Taka for the whole demo.
export function formatTaka(amount: number): string {
  const n = Math.round(amount || 0);
  return "৳" + n.toLocaleString("en-US");
}

// Compact form for charts/cards, e.g. ৳12.4k, ৳1.2L (lakh).
export function formatTakaCompact(amount: number): string {
  const n = Math.round(amount || 0);
  if (n >= 10000000) return "৳" + (n / 10000000).toFixed(1) + "Cr";
  if (n >= 100000) return "৳" + (n / 100000).toFixed(1) + "L";
  if (n >= 1000) return "৳" + (n / 1000).toFixed(1) + "k";
  return "৳" + n;
}

export function formatDate(d: Date | string): string {
  const date = typeof d === "string" ? new Date(d) : d;
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatDateTime(d: Date | string): string {
  const date = typeof d === "string" ? new Date(d) : d;
  return date.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function relativeDay(d: Date | string): string {
  const date = typeof d === "string" ? new Date(d) : d;
  const diff = Date.now() - date.getTime();
  const days = Math.floor(diff / 86400000);
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  return formatDate(date);
}
