import { useTranslation } from "react-i18next";
import { PageHeader } from "../components/PageHeader";
import { CpuCard } from "../features/hardware/components/CpuCard";
import { GpuCard } from "../features/hardware/components/GpuCard";
import { MemoryCard } from "../features/hardware/components/MemoryCard";
import { StorageCard } from "../features/hardware/components/StorageCard";
import type { HardwareSection } from "../features/hardware/types";
import { useHardwareInfo } from "../features/hardware/useHardwareInfo";

export function HardwarePage() {
  const { t } = useTranslation();
  const { data, loading, error, refresh } = useHardwareInfo();

  const sectionError = (section: HardwareSection) =>
    data?.errors.find((e) => e.section === section)?.message;

  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <PageHeader title={t("nav.hardware")} description={t("hardware.description")} />
        <button
          type="button"
          onClick={refresh}
          disabled={loading}
          className="shrink-0 rounded-md border border-neutral-700 bg-neutral-900 px-3 py-1.5 text-sm text-neutral-200 transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading && data ? t("hardware.refreshing") : t("hardware.refresh")}
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-6 rounded-md border border-red-900 bg-red-950/40 px-4 py-3 text-sm text-red-300"
        >
          <p>{t("hardware.loadError")}</p>
          {error.message && <p className="mt-1 font-mono text-xs text-red-400">{error.message}</p>}
        </div>
      )}

      {loading && !data && <p className="text-sm text-neutral-400">{t("hardware.loading")}</p>}

      {data && (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          <CpuCard cpu={data.cpu} error={sectionError("cpu")} />
          <MemoryCard memory={data.memory} error={sectionError("memory")} />
          <GpuCard gpus={data.gpus} error={sectionError("gpu")} />
          <StorageCard disks={data.disks} error={sectionError("storage")} />
        </div>
      )}
    </>
  );
}
