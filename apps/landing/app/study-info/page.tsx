import SchoolCard from "@/components/study-info/SchoolCard";
import { withLanguage } from "@/components/study-info/shared";
import { LANGUAGE_SCHOOLS } from "@/data/language-schools";
import { whatsappLink } from "@/lib/contact";
import { getLanguage, landingTranslations } from "@/lib/i18n";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Info Study — Sekolah Bahasa Jepang",
  description: "Info sekolah bahasa di Jepang dan pendaftaran dengan pendampingan Nande Nihon.",
};

type StudyInfoPageProps = {
  searchParams?: Promise<{ lang?: string | string[]; city?: string | string[] }>;
};

export default async function StudyInfoPage({ searchParams }: StudyInfoPageProps) {
  const params = await searchParams;
  const language = getLanguage(params?.lang);
  const t = landingTranslations[language].studyInfoPage;

  const cities = Array.from(new Set(LANGUAGE_SCHOOLS.map((school) => school.city))).sort();
  const rawCity = Array.isArray(params?.city) ? params?.city[0] : params?.city;
  const selectedCity = rawCity && cities.includes(rawCity) ? rawCity : null;
  const schools = selectedCity
    ? LANGUAGE_SCHOOLS.filter((school) => school.city === selectedCity)
    : LANGUAGE_SCHOOLS;

  const chipClass = (active: boolean) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
      active ? "bg-primary-base text-white" : "border border-neutral-20 bg-white text-neutral-70 hover:border-primary-base hover:text-primary-base"
    }`;

  return (
    <div className="bg-[#FBFCFF]">
      <section className="relative overflow-hidden px-6 pb-16 pt-40 lg:px-8">
        <div className="absolute -left-20 top-24 h-64 w-64 rounded-full bg-primary-10 blur-3xl" />
        <div className="absolute -right-20 top-52 h-72 w-72 rounded-full bg-[#F4D8FF] opacity-80 blur-3xl" />
        <div className="relative mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.24em] text-primary-base">{t.eyebrow}</p>
          <h1 className="text-4xl font-bold leading-tight text-neutral-90 lg:text-5xl">{t.title}</h1>
          <p className="mt-5 text-base leading-relaxed text-neutral-60 lg:text-lg">{t.description}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-8">
        <h2 className="text-center text-2xl font-bold text-neutral-90">{t.stepsTitle}</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {t.steps.map((step) => (
            <li key={step.number} className="rounded-3xl border border-neutral-20 bg-white p-6">
              <span className="text-3xl font-black text-primary-30">{step.number}</span>
              <h3 className="mt-3 font-bold text-neutral-90">{step.title}</h3>
              <p className="mt-2 text-sm text-neutral-60">{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="sekolah" className="mx-auto max-w-7xl scroll-mt-32 px-6 pb-20 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h2 className="text-2xl font-bold text-neutral-90">{t.schoolsTitle}</h2>
          {cities.length > 1 ? (
            <nav aria-label={t.schoolsTitle} className="flex flex-wrap gap-2">
              <Link href={withLanguage("/study-info", language) + "#sekolah"} className={chipClass(!selectedCity)}>
                {t.allCities}
              </Link>
              {cities.map((city) => (
                <Link
                  key={city}
                  href={withLanguage(`/study-info?city=${encodeURIComponent(city)}`, language) + "#sekolah"}
                  className={chipClass(selectedCity === city)}
                >
                  {city}
                </Link>
              ))}
            </nav>
          ) : null}
        </div>

        {schools.length === 0 ? (
          <p className="mt-10 text-center font-medium italic text-neutral-40">{t.empty}</p>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {schools.map((school) => (
              <SchoolCard key={school.slug} school={school} t={t} language={language} />
            ))}
          </div>
        )}
      </section>

      <section className="px-6 pb-24 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-3xl bg-linear-to-br from-[#142d63] to-primary-base p-10 text-center text-white">
          <h2 className="text-2xl font-bold lg:text-3xl">{t.ctaTitle}</h2>
          <p className="mt-3 text-blue-100">{t.ctaDescription}</p>
          <a
            href={whatsappLink(t.ctaWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-xl bg-white px-6 py-3 font-bold text-primary-base transition-transform hover:scale-105"
          >
            {t.ctaButton}
          </a>
        </div>
      </section>
    </div>
  );
}
