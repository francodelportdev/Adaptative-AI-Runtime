import { useTranslation } from "react-i18next";
import { Card } from "../../../components/Card";
import { InfoList } from "../../../components/InfoList";
import type { MemoryInfo, SwapInfo } from "../types";
import { useFormatters } from "../useFormatters";
import { SectionErrorMessage } from "./SectionError";
import { UsageBar } from "./UsageBar";

export function MemoryCard({ memory, error }: { memory: MemoryInfo | null; error?: string }) {
  const { t } = useTranslation();
  const format = useFormatters();

  const swapValue = (swap: SwapInfo | null) => {
    if (swap === null) return format.text(null);
    if (swap.totalBytes === 0) return t("hardware.memory.noSwap");
    return t("hardware.memory.swapValue", {
      free: format.bytes(swap.freeBytes),
      total: format.bytes(swap.totalBytes),
    });
  };

  return (
    <Card title={t("hardware.sections.memory")}>
      {error !== undefined && <SectionErrorMessage message={error} />}
      {memory && (
        <div className="flex flex-col gap-4">
          <UsageBar
            used={memory.totalBytes - memory.availableBytes}
            total={memory.totalBytes}
            label={t("hardware.memory.usage", {
              percent: format.percent(memory.totalBytes - memory.availableBytes, memory.totalBytes),
            })}
          />
          <InfoList
            items={[
              { label: t("hardware.memory.total"), value: format.bytes(memory.totalBytes) },
              { label: t("hardware.memory.available"), value: format.bytes(memory.availableBytes) },
              { label: t("hardware.memory.diskSwap"), value: swapValue(memory.diskSwap) },
              ...(memory.zramSwap
                ? [{ label: t("hardware.memory.zramSwap"), value: swapValue(memory.zramSwap) }]
                : []),
            ]}
          />
        </div>
      )}
    </Card>
  );
}
