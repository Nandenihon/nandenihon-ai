import { CLASS_PACKAGES, type ClassPackage } from "@/data/class-packages";
import { whatsappLink } from "@/lib/contact";
import { localize, type Language, type LandingTranslations } from "@/lib/i18n";
import { getStudentPortalUrl } from "@/lib/studentPortal";
import { Check, X } from "lucide-react";

type PackageSectionProps = {
  t: LandingTranslations["classPackages"];
  language: Language;
};

function formatRupiah(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

function PackagePrice({ item, t, language }: { item: ClassPackage; t: PackageSectionProps["t"]; language: Language }) {
  if (item.isFree) {
    return <p className="text-3xl font-black text-neutral-90">{t.free}</p>;
  }
  if (item.price === null) {
    return <p className="text-lg font-bold text-neutral-60">{t.priceTbd}</p>;
  }
  return (
    <div>
      {item.originalPrice ? (
        <p className="text-sm font-semibold text-neutral-40 line-through">{formatRupiah(item.originalPrice)}</p>
      ) : null}
      <p className="text-3xl font-black text-neutral-90">
        {formatRupiah(item.price)}
        {item.pricePeriod ? (
          <span className="ml-1 text-sm font-semibold text-neutral-50">{localize(item.pricePeriod, language)}</span>
        ) : null}
      </p>
    </div>
  );
}

/** Pricing cards for the class tiers. Data lives in data/class-packages.ts. */
export default function PackageSection({ t, language }: PackageSectionProps) {
  const registerUrl = `${getStudentPortalUrl()}/register`;

  return (
    <section id="paket" className="mx-auto max-w-7xl scroll-mt-32 px-6 py-15 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-primary-base">{t.eyebrow}</p>
        <h2 className="mt-3 text-3xl font-bold text-neutral-90 lg:text-4xl">{t.title}</h2>
        <p className="mt-4 text-neutral-60">{t.description}</p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {CLASS_PACKAGES.map((item) => (
          <article
            key={item.id}
            className={`relative flex flex-col rounded-3xl bg-white p-6 shadow-[0_8px_30px_rgba(38,70,130,0.08)] ${
              item.highlighted ? "border-2 border-primary-base" : "border border-neutral-20"
            }`}
          >
            {item.badge ? (
              <span
                className={`absolute -top-3 left-6 rounded-full px-3 py-1 text-xs font-bold ${
                  item.isFree ? "bg-success-10 text-success-100" : "bg-primary-base text-white"
                }`}
              >
                {localize(item.badge, language)}
              </span>
            ) : null}

            <h3 className="mt-2 text-xl font-bold text-neutral-90">{localize(item.name, language)}</h3>
            <p className="mt-2 min-h-12 text-sm text-neutral-60">{localize(item.description, language)}</p>

            <div className="mt-5 min-h-16">
              <PackagePrice item={item} t={t} language={language} />
            </div>

            <ul className="mt-6 flex-1 space-y-3 border-t border-neutral-20 pt-6">
              {item.benefits.map((benefit) => (
                <li
                  key={benefit.text.id}
                  className={`flex items-start gap-2 text-sm ${benefit.included ? "text-neutral-80" : "text-neutral-40 line-through"}`}
                >
                  {benefit.included ? (
                    <Check size={18} className="mt-0.5 shrink-0 text-success-100" aria-hidden="true" />
                  ) : (
                    <X size={18} className="mt-0.5 shrink-0 text-neutral-40" aria-hidden="true" />
                  )}
                  <span>{localize(benefit.text, language)}</span>
                </li>
              ))}
            </ul>

            <a
              href={registerUrl}
              className={`mt-6 block rounded-xl px-4 py-3 text-center text-sm font-bold transition-colors ${
                item.highlighted
                  ? "bg-primary-base text-white hover:bg-blue-700"
                  : "border border-primary-base text-primary-base hover:bg-primary-10"
              }`}
            >
              {t.registerButton}
            </a>
          </article>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-center gap-2 text-center">
        <a
          href={whatsappLink(t.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-bold text-primary-base underline-offset-4 hover:underline"
        >
          {t.askButton}
        </a>
        <p className="text-xs text-neutral-50">{t.note}</p>
      </div>
    </section>
  );
}
