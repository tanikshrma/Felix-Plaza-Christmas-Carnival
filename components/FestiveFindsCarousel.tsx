'use client';

import React, { useRef, useState, useSyncExternalStore } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Footprints,
  Home,
  Shirt,
  Utensils,
} from 'lucide-react';
import homeDecorImg from '@/src/assets/images/indian_home_decor_1797246977350.jpg';
import festiveFoodImg from '@/src/assets/images/indian_festive_food_1797246979508.jpg';
import apparelImg from '@/src/assets/images/indian_winter_apparel_1797246978333.jpg';
import footwearImg from '@/src/assets/images/indian_festive_footwear_1797246977943.jpg';

function subscribeViewport(callback: () => void) {
  window.addEventListener('resize', callback);
  return () => window.removeEventListener('resize', callback);
}

function getVisibleCountSnapshot(): number {
  return window.innerWidth < 768 ? 1 : 2;
}

function getServerVisibleCount(): number {
  return 2;
}

interface FestiveFindItem {
  id: string;
  title: string;
  description: string;
  icon: 'home' | 'food' | 'apparel' | 'footwear';
  image: StaticImageData;
  imageAlt: string;
}

const FESTIVE_FINDS: FestiveFindItem[] = [
  {
    id: 'home-decor',
    title: 'HOME DECOR',
    description: 'Bring the Christmas spirit into your home.',
    icon: 'home',
    image: homeDecorImg,
    imageAlt:
      'Indian Christmas carnival home decor stall with glowing brass lanterns, embroidered cushions, pine wreaths, and warm fairy lights',
  },
  {
    id: 'food',
    title: 'FOOD',
    description: 'Explore delicious festive treats and flavours.',
    icon: 'food',
    image: festiveFoodImg,
    imageAlt:
      'Indian Christmas market food counter with steaming masala chai, hot chocolate with marshmallows, plum cake, and festive gingerbread cookies',
  },
  {
    id: 'apparel',
    title: 'APPAREL',
    description: 'Discover festive fashion and winter essentials.',
    icon: 'apparel',
    image: apparelImg,
    imageAlt:
      'Indian shoppers browsing crimson embroidered velvet jackets, Pashmina shawls, and festive winter knitwear at a Gurugram Christmas market stall',
  },
  {
    id: 'footwear',
    title: 'FOOTWEAR',
    description: 'Find styles for every festive occasion.',
    icon: 'footwear',
    image: footwearImg,
    imageAlt:
      'Handcrafted embroidered Indian juttis in crimson velvet and gold zari alongside cozy winter boots and festive party heels on pine-trimmed shelves',
  },
];

function CategoryIcon({ icon }: { icon: FestiveFindItem['icon'] }) {
  const cls = 'w-3.5 h-3.5 text-[#F3D89B] shrink-0';
  switch (icon) {
    case 'home':
      return <Home className={cls} />;
    case 'food':
      return <Utensils className={cls} />;
    case 'apparel':
      return <Shirt className={cls} />;
    case 'footwear':
      return <Footprints className={cls} />;
  }
}

export default function FestiveFindsCarousel() {
  const visibleCount = useSyncExternalStore(
    subscribeViewport,
    getVisibleCountSnapshot,
    getServerVisibleCount
  );
  const [pageIndex, setPageIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const totalPages = Math.ceil(FESTIVE_FINDS.length / visibleCount);
  const activePage = Math.min(pageIndex, totalPages - 1);

  const handlePrev = () => {
    setPageIndex((prev) => {
      const clamped = Math.min(prev, totalPages - 1);
      return clamped <= 0 ? totalPages - 1 : clamped - 1;
    });
  };

  const handleNext = () => {
    setPageIndex((prev) => {
      const clamped = Math.min(prev, totalPages - 1);
      return clamped >= totalPages - 1 ? 0 : clamped + 1;
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 40) {
      if (delta > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  return (
    <section
      aria-labelledby="festive-finds-heading"
      className="relative z-20 mx-auto max-w-[1060px] px-4 sm:px-6 py-10 sm:py-14"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="text-center"
      >
        <p className="font-sans-body text-[11px] sm:text-xs font-bold tracking-[0.22em] text-[#F3D89B] uppercase">
          SHOP LOCAL <span className="mx-1.5 text-[#D8B36A]">•</span> EXPLORE MORE
        </p>

        <h2
          id="festive-finds-heading"
          className="mt-2 font-serif-festive font-extrabold tracking-[0.05em] text-[#F3E3C3] uppercase whitespace-nowrap leading-tight text-[clamp(0.98rem,4.7vw,2.25rem)] [text-shadow:0_3px_12px_rgba(32,2,4,0.8)]"
        >
          DISCOVER THE FESTIVE FINDS
        </h2>

        <p className="mx-auto mt-2.5 max-w-xl font-sans-body text-xs sm:text-sm leading-relaxed text-[#FFF2D9]/85">
          From festive fashion and handcrafted home decor to delicious winter treats
          and statement footwear, discover a little something for everyone.
        </p>
      </motion.div>

      {/* 2-by-2 Slide Carousel Container */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Festive Finds Categories"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative mt-8 sm:mt-10 outline-none focus-visible:ring-2 focus-visible:ring-[#D8B36A] rounded-2xl"
      >
        {/* Previous Circular Blur Arrow */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous festive finds"
          className="absolute -left-2 sm:-left-5 top-1/2 z-30 -translate-y-1/2 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border-0 bg-[#FFF9EC]/20 backdrop-blur-md text-[#FFF9EC] shadow-[0_6px_18px_rgba(25,0,2,0.35)] hover:bg-[#FFF9EC]/32 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF2D9] transition-all cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Next Circular Blur Arrow */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next festive finds"
          className="absolute -right-2 sm:-right-5 top-1/2 z-30 -translate-y-1/2 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border-0 bg-[#FFF9EC]/20 backdrop-blur-md text-[#FFF9EC] shadow-[0_6px_18px_rgba(25,0,2,0.35)] hover:bg-[#FFF9EC]/32 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF2D9] transition-all cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Screen-reader live slide announcement */}
        <p className="sr-only" aria-live="polite">
          Showing slide {activePage + 1} of {totalPages}
        </p>

        {/* Slide Viewport Track */}
        <div className="overflow-hidden px-1 sm:px-2 py-2">
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
            style={{
              transform: `translate3d(-${activePage * 100}%, 0, 0)`,
            }}
          >
            {FESTIVE_FINDS.map((item) => (
              <div
                key={item.id}
                className="shrink-0 px-2.5 sm:px-3.5"
                style={{ width: `${100 / visibleCount}%` }}
              >
                <article className="scalloped-cream-card group relative flex h-full flex-col rounded-2xl border-2 border-[#E7C684] p-3 sm:p-3.5 shadow-none transition-transform duration-200 hover:-translate-y-1">
                  {/* Inner subtle stitched frame */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-1.5 sm:inset-2 rounded-xl border border-dashed border-[#C79C52]/55"
                  />

                  {/* Top Indian Festive Photography Frame */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#C79C52]/80 bg-[#3B0407]">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 768px) 92vw, 480px"
                      referrerPolicy="no-referrer"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>

                  {/* Overlapping Festive Crimson Category Ribbon Badge */}
                  <div className="relative z-10 -mt-4 flex justify-center px-3">
                    <div className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#E5C175] bg-gradient-to-b from-[#B30C16] to-[#6F050B] px-4 py-1.5">
                      <CategoryIcon icon={item.icon} />
                      <h3 className="font-serif-festive text-xs sm:text-[13px] font-bold tracking-[0.12em] text-[#FFF9EC] uppercase whitespace-nowrap">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  {/* Card Description */}
                  <div className="relative z-10 flex flex-1 items-center justify-center px-3 pt-3 pb-2.5 text-center">
                    <p className="font-sans-body text-xs sm:text-sm font-semibold leading-snug text-[#3D1510]">
                      {item.description}
                    </p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
