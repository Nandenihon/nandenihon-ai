import type { LanguageSchool } from "@/data/language-schools";
import { localize, type Language } from "@/lib/i18n";
import { CalendarDays, Clock, MapPin, Wallet } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  SCHOOL_IMAGE_FALLBACK,
  formatYen,
  schoolRegisterLink,
  withLanguage,
  type StudyInfoTranslations,
} from "./shared";

type SchoolCardProps = {
  school: LanguageSchool;
  t: StudyInfoTranslations;
  language: Language;
};

export default function SchoolCard({ school, t, language }: SchoolCardProps) {
  const detailHref = withLanguage(`/study-info/${school.slug}`, language);

  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-neutral-20 bg-white shadow-[0_8px_30px_rgba(38,70,130,0.08)]">
      <Link href={detailHref} className="relative block aspect-video bg-primary-10">
        <Image
          src={school.image || SCHOOL_IMAGE_FALLBACK}
          alt={school.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
        {school.isPlaceholder ? (
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-neutral-70">
            {t.placeholderBadge}
          </span>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-primary-base">
          <MapPin size={14} aria-hidden="true" />
          {school.city}, {school.prefecture}
        </p>
        <h3 className="mt-2 text-xl font-bold text-neutral-90">
          <Link href={detailHref} className="hover:text-primary-base">
            {school.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm text-neutral-60">{localize(school.summary, language)}</p>

        <dl className="mt-5 grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
          <div>
            <dt className="flex items-center gap-1 text-neutral-40">
              <CalendarDays size={14} aria-hidden="true" />
              {t.intake}
            </dt>
            <dd className="font-semibold text-neutral-80">
              {school.intakes.map((intake) => localize(intake, language)).join(", ")}
            </dd>
          </div>
          <div>
            <dt className="flex items-center gap-1 text-neutral-40">
              <Clock size={14} aria-hidden="true" />
              {t.duration}
            </dt>
            <dd className="font-semibold text-neutral-80">{localize(school.duration, language)}</dd>
          </div>
          <div>
            <dt className="flex items-center gap-1 text-neutral-40">
              <Wallet size={14} aria-hidden="true" />
              {t.tuition}
            </dt>
            <dd className="font-semibold text-neutral-80">
              {school.tuitionPerYearYen === null ? t.tuitionContact : formatYen(school.tuitionPerYearYen)}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-1 flex-col justify-end gap-3 sm:flex-row sm:items-end">
          <a
            href={schoolRegisterLink(school, t)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 rounded-xl bg-primary-base px-4 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-blue-700"
          >
            {t.registerButton}
          </a>
          <Link
            href={detailHref}
            className="rounded-xl border border-primary-base px-4 py-3 text-center text-sm font-bold text-primary-base transition-colors hover:bg-primary-10"
          >
            {t.detailButton}
          </Link>
        </div>
      </div>
    </article>
  );
}
