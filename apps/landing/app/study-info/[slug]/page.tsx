import {
  SCHOOL_IMAGE_FALLBACK,
  formatYen,
  schoolRegisterLink,
  withLanguage,
} from "@/components/study-info/shared";
import { LANGUAGE_SCHOOLS, findSchoolBySlug } from "@/data/language-schools";
import { getLanguage, landingTranslations, localize } from "@/lib/i18n";
import { ArrowLeft, Check, ExternalLink, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type SchoolDetailPageProps = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ lang?: string | string[] }>;
};

export function generateStaticParams() {
  return LANGUAGE_SCHOOLS.map((school) => ({ slug: school.slug }));
}

export async function generateMetadata({ params }: SchoolDetailPageProps): Promise<Metadata> {
  const school = findSchoolBySlug((await params).slug);
  if (!school) return { title: "Info Study" };
  return {
    title: `${school.name} — Info Study`,
    description: school.summary.id,
  };
}

export default async function SchoolDetailPage({ params, searchParams }: SchoolDetailPageProps) {
  const school = findSchoolBySlug((await params).slug);
  if (!school) notFound();

  const language = getLanguage((await searchParams)?.lang);
  const t = landingTranslations[language].studyInfoPage;

  const facts = [
    { label: t.intake, value: school.intakes.map((intake) => localize(intake, language)).join(", ") },
    { label: t.duration, value: localize(school.duration, language) },
    { label: t.tuition, value: school.tuitionPerYearYen === null ? t.tuitionContact : formatYen(school.tuitionPerYearYen) },
    { label: t.minimumLevel, value: localize(school.minimumLevel, language) },
  ];

  return (
    <div className="bg-[#FBFCFF] px-6 pb-24 pt-40 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          href={withLanguage("/study-info", language)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary-base hover:underline"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          {t.backButton}
        </Link>

        <div className="relative mt-6 aspect-[21/9] overflow-hidden rounded-3xl bg-primary-10">
          <Image
            src={school.image || SCHOOL_IMAGE_FALLBACK}
            alt={school.name}
            fill
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover"
            priority
          />
          {school.isPlaceholder ? (
            <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-neutral-70">
              {t.placeholderBadge}
            </span>
          ) : null}
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_320px]">
          <div>
            <p className="flex items-center gap-1 text-sm font-bold uppercase tracking-wider text-primary-base">
              <MapPin size={16} aria-hidden="true" />
              {school.city}, {school.prefecture}
            </p>
            <h1 className="mt-2 text-3xl font-bold text-neutral-90 lg:text-4xl">{school.name}</h1>
            <p className="mt-4 leading-relaxed text-neutral-60">{localize(school.description, language)}</p>

            {school.highlights.length > 0 ? (
              <>
                <h2 className="mt-8 text-lg font-bold text-neutral-90">{t.highlights}</h2>
                <ul className="mt-3 space-y-2">
                  {school.highlights.map((item) => (
                    <li key={item.id} className="flex items-start gap-2 text-neutral-70">
                      <Check size={18} className="mt-0.5 shrink-0 text-success-100" aria-hidden="true" />
                      {localize(item, language)}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}

            {school.requirements.length > 0 ? (
              <>
                <h2 className="mt-8 text-lg font-bold text-neutral-90">{t.requirements}</h2>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-neutral-70">
                  {school.requirements.map((item) => (
                    <li key={item.id}>{localize(item, language)}</li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>

          <aside className="h-fit rounded-3xl border border-neutral-20 bg-white p-6 shadow-[0_8px_30px_rgba(38,70,130,0.08)] lg:sticky lg:top-36">
            <dl className="space-y-4">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-neutral-40">{fact.label}</dt>
                  <dd className="mt-1 font-semibold text-neutral-80">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <a
              href={schoolRegisterLink(school, t)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 block rounded-xl bg-primary-base px-4 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-blue-700"
            >
              {t.registerButton}
            </a>
            {school.website ? (
              <a
                href={school.website}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center justify-center gap-1 text-sm font-semibold text-primary-base hover:underline"
              >
                {t.website}
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            ) : null}
          </aside>
        </div>
      </div>
    </div>
  );
}
