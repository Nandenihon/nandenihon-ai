export const languages = [
  {
    code: "id",
    label: "Indonesia",
    shortLabel: "ID",
    flagSrc: "/images/flags/id.png",
  },
  {
    code: "en",
    label: "English",
    shortLabel: "EN",
    flagSrc: "/images/flags/en.png",
  },
  {
    code: "ja",
    label: "日本語",
    shortLabel: "JA",
    flagSrc: "/images/flags/ja.png",
  },
] as const;

export type Language = (typeof languages)[number]["code"];

export const defaultLanguage: Language = "id";

export function getLanguage(value?: string | string[] | null): Language {
  const language = Array.isArray(value) ? value[0] : value;

  return languages.some((item) => item.code === language)
    ? (language as Language)
    : defaultLanguage;
}

export const navFooterTranslations = {
  id: {
    nav: {
      home: "Home",
      about: "Tentang",
      class: "Kelas",
      article: "Artikel",
      information: "Informasi",
      counseling: "Konseling",
      merchandise: "Merchandise",
      gallery: "Galeri",
      studyInfo: "Info Study",
      contact: "Kontak",
      contactUs: "Hubungi Kami",
      language: "Bahasa",
    },
    footer: {
      tagline: "Temukan Dunia Jepang Bersama Kami",
      contactTitle: "Kontak Kami",
      rightsReserved: "All rights reserved.",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      class: "Classes",
      article: "Articles",
      information: "Information",
      counseling: "Counseling",
      merchandise: "Merchandise",
      gallery: "Gallery",
      studyInfo: "Study Info",
      contact: "Contact",
      contactUs: "Contact Us",
      language: "Language",
    },
    footer: {
      tagline: "Discover Japan With Us",
      contactTitle: "Contact Us",
      rightsReserved: "All rights reserved.",
    },
  },
  ja: {
    nav: {
      home: "ホーム",
      about: "私たちについて",
      class: "クラス",
      article: "記事",
      information: "情報",
      counseling: "カウンセリング",
      merchandise: "グッズ",
      gallery: "ギャラリー",
      studyInfo: "留学情報",
      contact: "お問い合わせ",
      contactUs: "お問い合わせ",
      language: "言語",
    },
    footer: {
      tagline: "私たちと一緒に日本の世界を見つけよう",
      contactTitle: "お問い合わせ",
      rightsReserved: "All rights reserved.",
    },
  },
} as const;
