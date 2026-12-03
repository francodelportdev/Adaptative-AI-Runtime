import { useTranslation } from "react-i18next";
import { PageHeader } from "../components/PageHeader";

interface PlaceholderPageProps {
  page: "dashboard" | "models" | "hardware";
}

export function PlaceholderPage({ page }: PlaceholderPageProps) {
  const { t } = useTranslation();

  return (
    <>
      <PageHeader title={t(`nav.${page}`)} description={t(`pages.${page}.description`)} />
      <p className="text-sm text-neutral-500">{t("pages.comingSoon")}</p>
    </>
  );
}
