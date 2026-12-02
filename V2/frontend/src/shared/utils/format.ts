// Formatting mirrors the PHP helpers so both versions render identical text:
// number_format() for thousands separators, number_format($kg, 1), and date('d M Y, h:i A').

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}

export function formatWeight(value: number): string {
  return value.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

export function formatTodayDate(): string {
  return new Intl.DateTimeFormat("en", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());
}

// Formatted in UTC: the PHP reference renders date() from a UTC connection, so local time
// here would shift every transaction timestamp.
export function formatActivityDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  const day = String(date.getUTCDate()).padStart(2, "0");
  const month = date.toLocaleString("en-US", { month: "short", timeZone: "UTC" });
  const hours24 = date.getUTCHours();
  const suffix = hours24 >= 12 ? "PM" : "AM";
  const hours = String(hours24 % 12 === 0 ? 12 : hours24 % 12).padStart(2, "0");
  const minutes = String(date.getUTCMinutes()).padStart(2, "0");

  return `${day} ${month} ${date.getUTCFullYear()}, ${hours}:${minutes} ${suffix}`;
}

export function formatPointsChange(value: number): string {
  return `${value > 0 ? "+" : ""}${formatNumber(value)} pts`;
}

export function formatPercent(value: number): string {
  return `${Math.round(value)}%`;
}

export function clampPercent(value: number): number {
  return Math.min(100, Math.max(0, value));
}

export function getInitial(fullName: string): string {
  const firstName = fullName.trim().split(/\s+/)[0] ?? "";
  return firstName.slice(0, 1);
}
