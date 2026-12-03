import { useTranslation } from "react-i18next";
import { PageHeader } from "../components/PageHeader";
import { LanguageSelector } from "../features/settings/LanguageSelector";

export function SettingsPage() {
  const { t } = useTranslation();

  return (
    <>
      <PageHeader title={t("nav.settings")} description={t("settings.description")} />
      <section className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-5">
        <LanguageSelector />
      </section>
    </>
  );
}
