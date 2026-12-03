import { useTranslation } from "react-i18next";
import { Card } from "../../../components/Card";
import { InfoList } from "../../../components/InfoList";
import type { DiskInfo } from "../types";
import { useFormatters } from "../useFormatters";
import { SectionErrorMessage } from "./SectionError";
import { UsageBar } from "./UsageBar";

export function StorageCard({ disks, error }: { disks: DiskInfo[]; error?: string }) {
  const { t } = useTranslation();
  const format = useFormatters();

  return (
    <Card title={t("hardware.sections.storage")}>
      {error !== undefined && <SectionErrorMessage message={error} />}
      {disks.length === 0 && error === undefined && (
        <p className="text-sm text-neutral-400">{t("hardware.storage.none")}</p>
      )}
      <div className="flex flex-col divide-y divide-neutral-800">
        {disks.map((disk) => (
          <div key={`${disk.name}:${disk.mountPoint}`} className="py-3 first:pt-0 last:pb-0">
            <p className="font-mono text-sm text-neutral-100">{disk.mountPoint}</p>
            <p className="mb-3 truncate text-xs text-neutral-500">{format.text(disk.name)}</p>
            <UsageBar
              used={disk.totalBytes - disk.freeBytes}
              total={disk.totalBytes}
              label={`${format.bytes(disk.freeBytes)} / ${format.bytes(disk.totalBytes)}`}
            />
            <div className="mt-3">
              <InfoList
                items={[
                  { label: t("hardware.storage.type"), value: t(`hardware.storage.types.${disk.kind}`) },
                  { label: t("hardware.storage.fileSystem"), value: format.text(disk.fileSystem) },
                  { label: t("hardware.storage.total"), value: format.bytes(disk.totalBytes) },
                  { label: t("hardware.storage.free"), value: format.bytes(disk.freeBytes) },
                  {
                    label: t("hardware.storage.removable"),
                    value: disk.removable ? t("hardware.yes") : t("hardware.no"),
                  },
                ]}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
