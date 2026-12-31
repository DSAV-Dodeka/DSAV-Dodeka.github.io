import { Link, useLocation } from "react-router";
import {
  LOCALES,
  type Locale,
  useLocale,
  swapLocaleInPath,
} from "$functions/i18n.ts";
import "./LanguageSwitcher.css";

const LABELS: Record<Locale, string> = {
  nl: "NL",
  en: "EN",
};

function LanguageSwitcher() {
  const current = useLocale();
  const pathname = useLocation().pathname;

  return (
    <div className="language-switcher">
      {LOCALES.map((locale, idx) => (
        <span key={locale} className="language-switcher__item">
          {locale === current ? (
            <span className="language-switcher__label language-switcher__label--active">
              {LABELS[locale]}
            </span>
          ) : (
            <Link
              to={swapLocaleInPath(pathname, locale)}
              className="language-switcher__label"
            >
              {LABELS[locale]}
            </Link>
          )}
          {idx < LOCALES.length - 1 && (
            <span className="language-switcher__separator">|</span>
          )}
        </span>
      ))}
    </div>
  );
}

export default LanguageSwitcher;
