interface UsageBarProps {
  used: number;
  total: number;
  label: string;
}

export function UsageBar({ used, total, label }: UsageBarProps) {
  const percent = total > 0 ? Math.min(100, Math.max(0, (used / total) * 100)) : 0;

  return (
    <div>
      <div className="h-1.5 overflow-hidden rounded-full bg-neutral-800">
        <div className="h-full rounded-full bg-neutral-300" style={{ width: `${percent}%` }} />
      </div>
      <p className="mt-1 text-xs text-neutral-500">{label}</p>
    </div>
  );
}
