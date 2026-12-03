import { useTranslation } from "react-i18next";

export function SectionErrorMessage({ message }: { message: string }) {
  const { t } = useTranslation();
  return <p className="text-sm text-red-400">{t("hardware.sectionError", { message })}</p>;
}
