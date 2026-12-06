import { open } from "@tauri-apps/plugin-dialog";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { RuntimeErrorInfo } from "../runtime/errors";
import { useRuntime } from "../runtime/RuntimeProvider";

export function LlamaServerSettings() {
  const { t } = useTranslation();
  const { backend, setBackendPath, refreshBackend } = useRuntime();
  const [saving, setSaving] = useState(false);
  const [rejected, setRejected] = useState<RuntimeErrorInfo | null>(null);

  const apply = async (path: string | null) => {
    setSaving(true);
    setRejected(await setBackendPath(path));
    setSaving(false);
  };

  const browse = async () => {
    const path = await open({ multiple: false, directory: false });
    if (path !== null) await apply(path);
  };

  const buttonClass =
    "rounded-md border border-neutral-700 bg-neutral-900 px-3 py-1.5 text-sm text-neutral-200 transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div className="flex flex-col gap-3">
      <div>
        <p className="text-sm font-medium text-neutral-200">{t("settings.llamaServer.label")}</p>
        <p className="text-xs text-neutral-500">{t("settings.llamaServer.hint")}</p>
      </div>

      <div className="rounded-md border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm">
        {backend.status === "checking" && <p className="text-neutral-400">{t("settings.llamaServer.checking")}</p>}
        {backend.status === "found" && (
          <>
            <p className="flex items-center gap-2 text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              {backend.info.build === null
                ? t("settings.llamaServer.foundUnknownBuild")
                : t("settings.llamaServer.found", { build: backend.info.build })}
              {backend.info.commit && <span className="text-xs text-neutral-500">({backend.info.commit})</span>}
            </p>
            <p className="mt-1 truncate font-mono text-xs text-neutral-400" title={backend.info.path}>
              {backend.info.path}
            </p>
            <p className="text-xs text-neutral-500">{t(`settings.llamaServer.sources.${backend.info.source}`)}</p>
          </>
        )}
        {backend.status === "missing" && (
          <p className="flex items-center gap-2 text-red-300">
            <span className="h-2 w-2 rounded-full bg-red-400" />
            {t(`runtime.errors.${backend.error.kind}`)}
          </p>
        )}
      </div>

      {rejected && (
        <p role="alert" className="text-xs text-red-400">
          {t("settings.llamaServer.rejected")} {t(`runtime.errors.${rejected.kind}`)}
          {rejected.message && <span className="mt-0.5 block font-mono">{rejected.message}</span>}
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => void browse()} disabled={saving} className={buttonClass}>
          {t("settings.llamaServer.browse")}
        </button>
        {backend.status === "found" && backend.info.source === "settings" && (
          <button type="button" onClick={() => void apply(null)} disabled={saving} className={buttonClass}>
            {t("settings.llamaServer.useSystemPath")}
          </button>
        )}
        <button type="button" onClick={refreshBackend} disabled={saving} className={buttonClass}>
          {t("settings.llamaServer.recheck")}
        </button>
      </div>
    </div>
  );
}
