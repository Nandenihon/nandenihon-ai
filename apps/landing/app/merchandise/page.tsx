import MerchandiseGrid, { type MerchandiseCardItem } from "@/components/merchandise/MerchandiseGrid";
import { getLanguage, landingTranslations } from "@/lib/i18n";
import { listMerchandiseItems } from "@repo/database";
import type { Metadata } from "next";
import { unstable_cache } from "next/cache";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Merchandise",
  description: "Daftar merchandise resmi Nande Nihon.",
};

function formatCurrency(value: number | string): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);
}

const getMerchandiseItems = unstable_cache(async (): Promise<MerchandiseCardItem[]> => {
  try {
    const result = await listMerchandiseItems({ limit: 120 });
    return result.data.map((item) => ({
      id: item.id,
      title: item.title,
      description: item.description,
      priceFormatted: formatCurrency(item.price),
      imageUrl: item.imageUrl,
    }));
  } catch (error) {
    console.error("Failed to fetch merchandise page:", error);
    return [];
  }
}, ["merchandise-page-items"], { revalidate: 300, tags: ["merchandise"] });

type MerchandisePageProps = {
  searchParams?: Promise<{ lang?: string | string[] }>;
};

export default async function MerchandisePage({ searchParams }: MerchandisePageProps) {
  const params = await searchParams;
  const t = landingTranslations[getLanguage(params?.lang)].merchandisePage;
  const items = await getMerchandiseItems();

  return (
    <div className="bg-[#FBFCFF]">
      <section className="relative overflow-hidden px-6 pb-20 pt-40 lg:px-8">
        <div className="absolute left-[-80px] top-24 h-64 w-64 rounded-full bg-primary-10 blur-3xl" />
        <div className="absolute right-[-80px] top-52 h-72 w-72 rounded-full bg-[#F4D8FF] opacity-80 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.24em] text-primary-base">
              {t.eyebrow}
            </p>
            <h1 className="text-4xl font-bold leading-tight text-neutral-90 lg:text-5xl">
              {t.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-neutral-60 lg:text-lg">
              {t.description}
            </p>
          </div>

          {items.length === 0 ? (
            <div className="rounded-[28px] border border-dashed border-primary-30 bg-white px-6 py-14 text-center text-neutral-50">
              {t.empty}
            </div>
          ) : (
            <MerchandiseGrid
              items={items}
              whatsappMessage={t.whatsappMessage}
              askButtonLabel={t.askButton}
            />
          )}
        </div>
      </section>
    </div>
  );
}
