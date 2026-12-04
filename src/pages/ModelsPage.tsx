import { useTranslation } from "react-i18next";
import { PageHeader } from "../components/PageHeader";
import { ModelInfoCard } from "../features/models/components/ModelInfoCard";
import { RecommendationCard } from "../features/recommender/components/RecommendationCard";
import { useModelAnalysis } from "../features/models/useModelAnalysis";

export function ModelsPage({ onOpenChat }: { onOpenChat: () => void }) {
  const { t } = useTranslation();
  const { data, loading, error, selectAndAnalyze } = useModelAnalysis();

  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <PageHeader title={t("nav.models")} description={t("models.description")} />
        <button
          type="button"
          onClick={() => void selectAndAnalyze()}
          disabled={loading}
          className="shrink-0 rounded-md border border-neutral-700 bg-neutral-900 px-3 py-1.5 text-sm text-neutral-200 transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {t("models.selectFile")}
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-6 rounded-md border border-red-900 bg-red-950/40 px-4 py-3 text-sm text-red-300"
        >
          <p>{t(`models.errors.${error.kind}`)}</p>
          {error.message && <p className="mt-1 font-mono text-xs text-red-400">{error.message}</p>}
        </div>
      )}

      {loading && <p className="text-sm text-neutral-400">{t("models.analyzing")}</p>}

      {!loading && data && (
        <div className="grid max-w-6xl grid-cols-1 items-start gap-4 xl:grid-cols-2">
          <ModelInfoCard analysis={data} />
          <RecommendationCard key={data.info.filePath} modelPath={data.info.filePath} onRunStarted={onOpenChat} />
        </div>
      )}

      {!loading && !data && !error && <p className="text-sm text-neutral-500">{t("models.empty")}</p>}
    </>
  );
}
