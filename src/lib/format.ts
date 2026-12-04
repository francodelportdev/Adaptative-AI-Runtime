const UNITS = ["B", "KB", "MB", "GB", "TB"] as const;

// Uses 1024-based units, as operating systems usually report memory
export function formatBytes(bytes: number, locale: string): string {
  let value = bytes;
  let unitIndex = 0;
  while (value >= 1024 && unitIndex < UNITS.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }
  const maximumFractionDigits = unitIndex >= 3 ? 1 : 0;
  const formatted = new Intl.NumberFormat(locale, { maximumFractionDigits }).format(value);
  return `${formatted} ${UNITS[unitIndex]}`;
}

export function formatPercent(part: number, total: number, locale: string): string {
  const ratio = total > 0 ? part / total : 0;
  return new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 0 }).format(ratio);
}
