import { useTranslation } from "react-i18next";
import { Badge } from "../../../components/Badge";
import { Card } from "../../../components/Card";
import { InfoList } from "../../../components/InfoList";
import type { CpuInfo } from "../types";
import { useFormatters } from "../useFormatters";
import { SectionErrorMessage } from "./SectionError";

export function CpuCard({ cpu, error }: { cpu: CpuInfo | null; error?: string }) {
  const { t } = useTranslation();
  const format = useFormatters();

  return (
    <Card title={t("hardware.sections.cpu")}>
      {error !== undefined && <SectionErrorMessage message={error} />}
      {cpu && (
        <div className="flex flex-col gap-4">
          <InfoList
            items={[
              { label: t("hardware.cpu.model"), value: format.text(cpu.brand) },
              { label: t("hardware.cpu.vendor"), value: format.text(cpu.vendor) },
              { label: t("hardware.cpu.architecture"), value: format.text(cpu.architecture) },
              { label: t("hardware.cpu.physicalCores"), value: format.text(cpu.physicalCores) },
              { label: t("hardware.cpu.logicalCores"), value: format.text(cpu.logicalCores) },
              {
                label: t("hardware.cpu.baseFrequency"),
                value:
                  cpu.baseFrequencyMhz === null
                    ? format.text(null)
                    : t("hardware.cpu.frequencyValue", { value: cpu.baseFrequencyMhz }),
              },
            ]}
          />
          <div>
            <p className="mb-2 text-sm text-neutral-500">{t("hardware.cpu.simd")}</p>
            {cpu.simd.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {cpu.simd.map((feature) => (
                  <Badge key={feature} label={feature} />
                ))}
              </div>
            ) : (
              <p className="text-sm text-neutral-400">{t("hardware.cpu.noSimd")}</p>
            )}
          </div>
        </div>
      )}
    </Card>
  );
}
