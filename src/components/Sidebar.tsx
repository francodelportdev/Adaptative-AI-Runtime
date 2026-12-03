import { useTranslation } from "react-i18next";
import { PAGE_IDS, type PageId } from "../pages/types";

interface SidebarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Sidebar({ activePage, onNavigate }: SidebarProps) {
  const { t } = useTranslation();

  return (
    <aside className="flex w-56 shrink-0 flex-col border-r border-neutral-800 bg-neutral-900">
      <div className="px-5 py-4 text-sm font-semibold tracking-wide text-neutral-100">
        {t("app.name")}
      </div>
      <nav aria-label={t("nav.label")} className="flex flex-col gap-1 px-3">
        {PAGE_IDS.map((page) => {
          const isActive = page === activePage;
          return (
            <button
              key={page}
              type="button"
              onClick={() => onNavigate(page)}
              aria-current={isActive ? "page" : undefined}
              className={`rounded-md px-3 py-2 text-left text-sm transition-colors ${
                isActive
                  ? "bg-neutral-800 text-neutral-100"
                  : "text-neutral-400 hover:bg-neutral-800/60 hover:text-neutral-200"
              }`}
            >
              {t(`nav.${page}`)}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
