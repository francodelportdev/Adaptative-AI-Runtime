import type { ReactNode } from "react";

export interface InfoItem {
  label: string;
  value: ReactNode;
}

export function InfoList({ items }: { items: InfoItem[] }) {
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
      {items.map(({ label, value }) => (
        <div key={label} className="contents">
          <dt className="text-neutral-500">{label}</dt>
          <dd className="text-neutral-100 tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
