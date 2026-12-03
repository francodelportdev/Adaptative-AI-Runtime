import { useTranslation } from "react-i18next";
import { changeLanguage, isLanguage, SUPPORTED_LANGUAGES } from "../../i18n";

export function LanguageSelector() {
  const { t, i18n } = useTranslation();

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="language-select" className="text-sm font-medium text-neutral-200">
        {t("settings.language.label")}
      </label>
      <select
        id="language-select"
        value={i18n.resolvedLanguage}
        onChange={(e) => {
          const value = e.currentTarget.value;
          if (isLanguage(value)) void changeLanguage(value);
        }}
        className="w-60 rounded-md border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm text-neutral-100 focus:border-neutral-500 focus:outline-none"
      >
        {SUPPORTED_LANGUAGES.map((lang) => (
          <option key={lang} value={lang}>
            {t(`languages.${lang}`)}
          </option>
        ))}
      </select>
      <p className="text-xs text-neutral-500">{t("settings.language.hint")}</p>
    </div>
  );
}
