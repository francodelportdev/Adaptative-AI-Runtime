export function Badge({ label }: { label: string }) {
  return (
    <span className="rounded border border-neutral-700 bg-neutral-800 px-1.5 py-0.5 font-mono text-xs text-neutral-200">
      {label}
    </span>
  );
}
