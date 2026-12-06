import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import type { LogLine } from "../types";

export function LogsPanel({ logs }: { logs: LogLine[] }) {
  const { t } = useTranslation();
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [logs]);

  return (
    <details className="rounded-lg border border-neutral-800 bg-neutral-900/50">
      <summary className="cursor-pointer px-4 py-2 text-sm text-neutral-400 select-none hover:text-neutral-200">
        {t("runtime.logs.title", { count: logs.length })}
      </summary>
      <div className="max-h-72 overflow-y-auto border-t border-neutral-800 px-4 py-2 font-mono text-xs leading-relaxed">
        {logs.length === 0 && <p className="text-neutral-500">{t("runtime.logs.empty")}</p>}
        {logs.map((line, index) => (
          <p
            key={index}
            className={`break-all whitespace-pre-wrap ${line.stream === "stderr" ? "text-neutral-400" : "text-neutral-300"}`}
          >
            {line.text}
          </p>
        ))}
        <div ref={end} />
      </div>
    </details>
  );
}
