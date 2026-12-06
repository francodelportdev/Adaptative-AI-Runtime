import { useTranslation } from "react-i18next";
import type { RuntimeState } from "../types";

const STYLES: Record<RuntimeState, string> = {
  stopped: "border-neutral-700 bg-neutral-800 text-neutral-300",
  starting: "border-sky-800 bg-sky-950/50 text-sky-300",
  loading: "border-sky-800 bg-sky-950/50 text-sky-300",
  ready: "border-emerald-800 bg-emerald-950/50 text-emerald-300",
  error: "border-red-900 bg-red-950/50 text-red-300",
};

export function RuntimeStatusBadge({ state }: { state: RuntimeState }) {
  const { t } = useTranslation();
  return (
    <span className={`rounded-md border px-2.5 py-1 text-sm font-medium ${STYLES[state]}`}>
      {t(`runtime.states.${state}`)}
    </span>
  );
}
