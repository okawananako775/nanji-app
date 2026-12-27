import i18n from "../i18n";
import type { AppLanguage } from "./appLanguage";

const PAGE_TITLES: Record<AppLanguage, string> = {
  en: "nanji? | Simplest Time Zone Converter",
  ja: "nanji? | 時差計算・世界時計を複数都市でひと目で比較",
};

export function applyAppLanguage(language: AppLanguage): void {
  document.documentElement.lang = language;
  document.title = PAGE_TITLES[language];
  if (i18n.language !== language) {
    void i18n.changeLanguage(language);
  }
}
