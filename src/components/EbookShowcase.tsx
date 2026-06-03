"use client";

import { useCallback, useRef, useState } from "react";
import { site } from "@/content/site";
import { EbookCard } from "./EbookCard";

const CARD_WIDTH = 168;
const CARD_GAP = 20;

export function EbookShowcase() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeDot, setActiveDot] = useState(0);
  const items = site.ebooks.items;

  const onScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const step = CARD_WIDTH + CARD_GAP;
    const index = Math.round(el.scrollLeft / step);
    setActiveDot(Math.min(Math.max(index, 0), items.length - 1));
  }, [items.length]);

  const scrollTo = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ left: index * (CARD_WIDTH + CARD_GAP), behavior: "smooth" });
    setActiveDot(index);
  };

  return (
    <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-center gap-4">
          <span
            className="h-px max-w-[120px] flex-1 bg-gold/70 sm:max-w-[180px]"
            aria-hidden
          />
          <h2 className="text-center font-display text-lg font-semibold text-navy sm:text-xl lg:text-2xl">
            {site.ebooks.title}
          </h2>
          <span
            className="h-px max-w-[120px] flex-1 bg-gold/70 sm:max-w-[180px]"
            aria-hidden
          />
        </div>

        {/* Desktop row */}
        <div className="mt-10 hidden items-end justify-center gap-5 lg:flex lg:gap-7 xl:gap-9">
          {items.map((book, index) => (
            <EbookCard
              key={book.slug}
              image={book.image}
              title={book.title}
              priority={index === 0}
            />
          ))}
        </div>

        {/* Mobile carousel */}
        <div className="mt-8 lg:hidden">
          <div
            ref={scrollRef}
            onScroll={onScroll}
            className="ebook-carousel -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[calc(50%-84px)] pb-2 sm:mx-0 sm:px-[calc(50%-84px)]"
          >
            {items.map((book, index) => (
              <div
                key={book.slug}
                className="w-[168px] shrink-0 snap-center"
              >
                <EbookCard
                  image={book.image}
                  title={book.title}
                  priority={index === 0}
                  className="w-full"
                />
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-center gap-2">
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to ebook ${i + 1}`}
                aria-current={activeDot === i ? "true" : undefined}
                onClick={() => scrollTo(i)}
                className={`h-2 rounded-full transition-all ${
                  activeDot === i ? "w-6 bg-gold" : "w-2 bg-border"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
