import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { RuntimeErrorInfo } from "../errors";
import { useRuntime } from "../RuntimeProvider";

interface RunPlanButtonProps {
  modelPath: string;
  contextSize: number;
  // False while the shown plan is still being re-evaluated for a new context
  planReady: boolean;
  doesNotFit: boolean;
  onStarted: () => void;
}

export function RunPlanButton({ modelPath, contextSize, planReady, doesNotFit, onStarted }: RunPlanButtonProps) {
  const { t } = useTranslation();
  const { backend, start } = useRuntime();
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState<RuntimeErrorInfo | null>(null);

  const disabledReason =
    backend.status === "checking"
      ? t("runtime.run.checkingBackend")
      : backend.status === "missing"
        ? t("runtime.run.noBackend")
        : doesNotFit
          ? t("runtime.run.doesNotFit")
          : null;

  const run = async () => {
    setStarting(true);
    setError(null);
    const result = await start(modelPath, contextSize);
    setStarting(false);
    if (result) setError(result);
    else onStarted();
  };

  return (
    <div className="flex flex-col gap-1.5">
      <button
        type="button"
        onClick={() => void run()}
        disabled={disabledReason !== null || !planReady || starting}
        className="self-start rounded-md bg-sky-600 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-sky-500 disabled:cursor-not-allowed disabled:bg-neutral-800 disabled:text-neutral-500"
      >
        {starting ? t("runtime.run.starting") : t("runtime.run.button")}
      </button>
      {disabledReason && <p className="text-xs text-neutral-500">{disabledReason}</p>}
      {error && (
        <p role="alert" className="text-xs text-red-400">
          {t(`runtime.errors.${error.kind}`)}
        </p>
      )}
    </div>
  );
}
