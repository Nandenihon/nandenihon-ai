"use client";

import { resolveUploadImageUrl, shouldBypassImageOptimizer } from "@/lib/images";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const GalleryLightbox = dynamic(() => import("./GalleryLightbox"), { ssr: false });

export interface GalleryPhoto {
  id: number;
  title: string;
  description: string | null;
  imageUrl: string;
}

interface GalleryGridProps {
  items: GalleryPhoto[];
  emptyLabel: string;
  zoomLabel: string;
  variant?: "preview" | "full";
}

const PAGE_BATCH_SIZE = 12;

const layoutClasses = [
  "md:col-span-2 lg:col-span-5 lg:row-span-2",
  "md:col-span-1 lg:col-span-3",
  "md:col-span-1 lg:col-span-4",
  "md:col-span-1 lg:col-span-4",
  "md:col-span-1 lg:col-span-3",
  "md:col-span-2 lg:col-span-5",
  "md:col-span-1 lg:col-span-4",
  "md:col-span-1 lg:col-span-4",
  "md:col-span-2 lg:col-span-4",
];

function getLayoutClass(index: number, variant: GalleryGridProps["variant"]) {
  if (variant === "full") {
    return layoutClasses[index % layoutClasses.length];
  }

  return layoutClasses[index % 6];
}

export default function GalleryGrid({
  items,
  emptyLabel,
  zoomLabel,
  variant = "preview",
}: GalleryGridProps) {
  const [selectedItem, setSelectedItem] = useState<GalleryPhoto | null>(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_BATCH_SIZE);

  useEffect(() => {
    if (!selectedItem) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedItem(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedItem]);

  if (items.length === 0) {
    return (
      <div className="rounded-[28px] border border-dashed border-primary-30 bg-white px-6 py-14 text-center text-neutral-50">
        {emptyLabel}
      </div>
    );
  }

  const displayedItems =
    variant === "full" ? items.slice(0, visibleCount) : items;
  const hasMore = variant === "full" && visibleCount < items.length;

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 auto-rows-[230px] gap-4 lg:gap-5">
        {displayedItems.map((item, index) => {
          const imageSrc = resolveUploadImageUrl(item.imageUrl);

          return (
            <button
              key={item.id}
              type="button"
              aria-label={`${zoomLabel}: ${item.title}`}
              onClick={() => setSelectedItem(item)}
              className={`group relative cursor-pointer overflow-hidden rounded-[28px] bg-neutral-10 text-left shadow-[0_18px_45px_rgba(38,70,130,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(38,70,130,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-base focus-visible:ring-offset-2 ${getLayoutClass(index, variant)}`}
            >
              <Image
                src={imageSrc}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                sizes="(min-width: 1024px) 36vw, (min-width: 768px) 50vw, 100vw"
                unoptimized={shouldBypassImageOptimizer(imageSrc)}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <h3 className="text-lg font-bold leading-tight lg:text-xl">
                  {item.title}
                </h3>
              </div>
            </button>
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

      {selectedItem && (
        <GalleryLightbox item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
    </>
  );
}
