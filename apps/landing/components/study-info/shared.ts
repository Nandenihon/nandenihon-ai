import type { LanguageSchool } from "@/data/language-schools";
import { whatsappLink } from "@/lib/contact";
import type { Language, LandingTranslations } from "@/lib/i18n";

export type StudyInfoTranslations = LandingTranslations["studyInfoPage"];

export const SCHOOL_IMAGE_FALLBACK = "/images/placeholder.jpg";

export function withLanguage(href: string, language: Language): string {
  if (language === "id") return href;
  return `${href}${href.includes("?") ? "&" : "?"}lang=${language}`;
}

export function formatYen(value: number): string {
  return new Intl.NumberFormat("ja-JP", { style: "currency", currency: "JPY", maximumFractionDigits: 0 }).format(value);
}

/** WhatsApp link to the Nande Nihon admin, prefilled with the chosen school. */
export function schoolRegisterLink(school: LanguageSchool, t: StudyInfoTranslations): string {
  const message = t.whatsappMessage.replace("{school}", school.name).replace("{city}", school.city);
  return whatsappLink(message);
}
