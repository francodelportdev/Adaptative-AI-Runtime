import { useTranslation } from "react-i18next";
import { useFormatters } from "../../hardware/useFormatters";

interface MemoryBarProps {
  title: string;
  budgetBytes: number;
  weightsBytes: number;
  kvBytes: number;
  overheadBytes: number;
}

const SEGMENTS = [
  { id: "weights", className: "bg-sky-500" },
  { id: "kv", className: "bg-violet-400" },
  { id: "overhead", className: "bg-neutral-400" },
] as const;

export function MemoryBar({ title, budgetBytes, weightsBytes, kvBytes, overheadBytes }: MemoryBarProps) {
  const { t } = useTranslation();
  const format = useFormatters();
  const used = weightsBytes + kvBytes + overheadBytes;
  const free = Math.max(0, budgetBytes - used);
  const over = Math.max(0, used - budgetBytes);
  const scale = Math.max(budgetBytes, used);
  const values = { weights: weightsBytes, kv: kvBytes, overhead: overheadBytes };
  const percent = (bytes: number) => (scale > 0 ? (bytes / scale) * 100 : 0);

  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-4 text-sm">
        <span className="text-neutral-300">{title}</span>
        <span className="text-xs text-neutral-500 tabular-nums">
          {t("recommendation.memory.usedOfBudget", {
            used: format.bytes(used),
            budget: format.bytes(budgetBytes),
          })}
        </span>
      </div>
      <div className="relative flex h-2.5 overflow-hidden rounded-full bg-neutral-800">
        {SEGMENTS.map(({ id, className }) => (
          <div key={id} className={className} style={{ width: `${percent(values[id])}%` }} />
        ))}
        {over > 0 && (
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-red-500"
            style={{ left: `${percent(budgetBytes)}%` }}
          />
        )}
      </div>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-400">
        {SEGMENTS.map(({ id, className }) => (
          <li key={id} className="flex items-center gap-1.5">
            <span className={`h-2 w-2 rounded-sm ${className}`} />
            {t(`recommendation.memory.${id}`)} {format.bytes(values[id])}
          </li>
        ))}
        <li className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-sm bg-neutral-800 ring-1 ring-neutral-600" />
          {over > 0
            ? t("recommendation.memory.over", { value: format.bytes(over) })
            : t("recommendation.memory.free", { value: format.bytes(free) })}
        </li>
      </ul>
    </div>
  );
}
