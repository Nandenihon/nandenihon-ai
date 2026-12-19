"use client";

import { useState } from "react";
import Image from "next/image";
import { LOCAL_IMAGE_FALLBACK, resolveUploadImageUrl, shouldBypassImageOptimizer } from "@/lib/images";
import { whatsappLink } from "@/lib/contact";

export interface MerchandiseCardItem {
  id: number;
  title: string;
  description: string | null;
  priceFormatted: string;
  imageUrl: string;
}

interface MerchandiseGridProps {
  items: MerchandiseCardItem[];
  whatsappMessage: string;
  askButtonLabel: string;
}

const PAGE_BATCH_SIZE = 12;

export default function MerchandiseGrid({
  items,
  whatsappMessage,
  askButtonLabel,
}: MerchandiseGridProps) {
  const [visibleCount, setVisibleCount] = useState(PAGE_BATCH_SIZE);
  const displayedItems = items.slice(0, visibleCount);
  const hasMore = visibleCount < items.length;

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {displayedItems.map((item) => {
          const imageSrc = resolveUploadImageUrl(item.imageUrl, LOCAL_IMAGE_FALLBACK);

          return (
            <article
              key={item.id}
              className="group overflow-hidden rounded-[28px] border border-primary-10 bg-white p-4 shadow-[0_18px_45px_rgba(38,70,130,0.10)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(38,70,130,0.18)]"
            >
              <div className="relative aspect-square overflow-hidden rounded-[22px] bg-neutral-10">
                <Image
                  src={imageSrc}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  unoptimized={shouldBypassImageOptimizer(imageSrc)}
                />
              </div>
              <div className="p-3">
                <div className="mt-2 flex items-start justify-between gap-4">
                  <h2 className="text-xl font-bold leading-tight text-neutral-90">
                    {item.title}
                  </h2>
                  <p className="shrink-0 rounded-full bg-primary-10 px-3 py-1 text-sm font-bold text-primary-base">
                    {item.priceFormatted}
                  </p>
                </div>
                {item.description && (
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-neutral-60">
                    {item.description}
                  </p>
                )}
                <a
                  href={whatsappLink(`${whatsappMessage} "${item.title}".`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-primary-base px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-base focus-visible:ring-offset-2"
                >
                  {askButtonLabel}
                </a>
              </div>
            </article>
          );
        })}
      </div>

      {hasMore && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + PAGE_BATCH_SIZE)}
            className="cursor-pointer rounded-full border-2 border-primary-base bg-white px-7 py-3 text-sm font-bold text-primary-base transition-all hover:-translate-y-0.5 hover:bg-primary-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-base focus-visible:ring-offset-2"
          >
            Muat Lebih Banyak ({items.length - visibleCount} tersisa)
          </button>
        </div>
      )}
    </>
  );
}
