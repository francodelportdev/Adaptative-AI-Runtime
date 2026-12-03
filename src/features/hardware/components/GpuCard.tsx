import { useTranslation } from "react-i18next";
import { Card } from "../../../components/Card";
import { InfoList } from "../../../components/InfoList";
import type { GpuInfo } from "../types";
import { useFormatters } from "../useFormatters";
import { SectionErrorMessage } from "./SectionError";

export function GpuCard({ gpus, error }: { gpus: GpuInfo[]; error?: string }) {
  const { t } = useTranslation();
  const format = useFormatters();

  return (
    <Card title={t("hardware.sections.gpu")}>
      {error !== undefined && <SectionErrorMessage message={error} />}
      {gpus.length === 0 && error === undefined && (
        <p className="text-sm text-neutral-400">{t("hardware.gpu.none")}</p>
      )}
      <div className="flex flex-col divide-y divide-neutral-800">
        {gpus.map((gpu, index) => (
          <div key={index} className="py-3 first:pt-0 last:pb-0">
            <p className="mb-3 text-sm font-medium text-neutral-100">{format.text(gpu.name)}</p>
            <InfoList
              items={[
                { label: t("hardware.gpu.vendor"), value: t(`hardware.gpu.vendors.${gpu.vendor}`) },
                {
                  label: t("hardware.gpu.memoryType"),
                  value: t(`hardware.gpu.memoryTypes.${gpu.memoryType}`),
                },
                { label: t("hardware.gpu.vramTotal"), value: format.bytes(gpu.vramTotalBytes) },
                { label: t("hardware.gpu.vramAvailable"), value: format.bytes(gpu.vramAvailableBytes) },
                { label: t("hardware.gpu.source"), value: t(`hardware.gpu.sources.${gpu.source}`) },
              ]}
            />
          </div>
        ))}
      </div>
    </Card>
  );
}
