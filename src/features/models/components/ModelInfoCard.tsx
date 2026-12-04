import { useTranslation } from "react-i18next";
import { Badge } from "../../../components/Badge";
import { Card } from "../../../components/Card";
import { InfoList } from "../../../components/InfoList";
import { formatBytes, formatParameterCount } from "../../../lib/format";
import type { ModelAnalysis } from "../types";

export function ModelInfoCard({ analysis }: { analysis: ModelAnalysis }) {
  const { t, i18n } = useTranslation();
  const locale = i18n.resolvedLanguage ?? i18n.language;
  const { info, kvCache } = analysis;

  const unknown = t("models.unknown");
  const text = (value: string | null) => value ?? unknown;
  const number = (value: number | null) =>
    value === null ? unknown : new Intl.NumberFormat(locale).format(value);
  const bytes = (value: number | null) => (value === null ? unknown : formatBytes(value, locale));

  return (
    <Card title={t("models.card.title")}>
      <p className="text-base font-medium text-neutral-100">{text(info.name)}</p>
      <p className="mb-4 truncate font-mono text-xs text-neutral-500" title={info.filePath}>
        {info.filePath}
      </p>
      <div className="flex flex-col gap-5">
        <InfoList
          items={[
            { label: t("models.card.architecture"), value: text(info.architecture) },
            {
              label: t("models.card.parameters"),
              value:
                info.parameterCount === null
                  ? unknown
                  : formatParameterCount(info.parameterCount, locale),
            },
            {
              label: t("models.card.quantization"),
              value: info.quantization ? (
                <span className="inline-flex items-center gap-2">
                  <Badge label={info.quantization.name} />
                  {info.quantization.source === "tensorTypes" && (
                    <span className="text-xs text-neutral-500">{t("models.card.quantizationInferred")}</span>
                  )}
                </span>
              ) : (
                unknown
              ),
            },
            { label: t("models.card.fileSize"), value: bytes(info.fileSizeBytes) },
            {
              label: t("models.card.contextLength"),
              value:
                info.contextLength === null
                  ? unknown
                  : t("models.card.tokens", { count: info.contextLength, value: number(info.contextLength) }),
            },
            { label: t("models.card.layers"), value: number(info.blockCount) },
          ]}
        />
        <div>
          <p className="mb-2 text-sm text-neutral-500">{t("models.card.kvCache")}</p>
          <InfoList
            items={kvCache.map((estimate) => ({
              label: t("models.card.kvCacheAt", {
                count: estimate.contextSize,
                value: number(estimate.contextSize),
              }),
              value: bytes(estimate.bytes),
            }))}
          />
          <p className="mt-2 text-xs text-neutral-500">{t("models.card.kvCacheHint")}</p>
        </div>
      </div>
    </Card>
  );
}
