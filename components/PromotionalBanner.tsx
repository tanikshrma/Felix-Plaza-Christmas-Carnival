'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight, Store, Utensils, Users } from 'lucide-react';
import promoMarketImg from '@/src/assets/images/indian_christmas_shop_local_1797248458450.jpg';
import deepGreenKnitImg from '@/src/assets/images/deep-green-knit.webp';
import snowyCornerGarlandImg from '@/src/assets/images/Snowy Evergreen Berry Corner Garland.png';
import gingerbreadManImg from '@/src/assets/images/Winking Gingerbread Man in Santa Hat.png';

export default function PromotionalBanner() {
  const scrollToRegistration = () => {
    const target = document.getElementById('register');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => {
        const firstInput = document.getElementById('reg-full-name');
        if (firstInput instanceof HTMLInputElement) {
          firstInput.focus({ preventScroll: true });
        }
      }, 650);
    }
  };

  return (
    <section
      aria-labelledby="promo-banner-heading"
      className="relative z-20 mx-auto max-w-[1140px] px-4 sm:px-6 pt-4 pb-8 sm:pb-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="gold-braid-frame relative overflow-hidden rounded-[24px] bg-[#0D3321] px-5 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-10"
        style={{
          backgroundImage: `radial-gradient(ellipse 88% 70% at 50% 18%, rgba(242, 224, 190, 0.19) 0%, rgba(232, 206, 164, 0.12) 52%, rgba(214, 184, 140, 0.07) 100%), radial-gradient(ellipse at 70% 25%, rgba(27, 86, 59, 0.44) 0%, rgba(16, 56, 38, 0.5) 55%, rgba(7, 29, 19, 0.58) 100%), url("${deepGreenKnitImg.src}")`,
          backgroundRepeat: 'no-repeat, no-repeat, repeat',
          backgroundSize: '100% 100%, 100% 100%, 360px auto',
        }}
      >
        {/* Dashed Inner Gold Embroidery Border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 sm:inset-3 rounded-[17px] border border-dashed border-[#D8B36A]/65"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Left: Tilted Scalloped Christmas Market Photograph with Snowy Evergreen Berry Garlands */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[420px] lg:max-w-none lg:-rotate-[2deg]">
              {/* Top-left Snowy Evergreen Berry Corner Garland */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 -left-6 sm:-top-8 sm:-left-8 z-20 w-28 sm:w-36 md:w-40 select-none"
              >
                <Image
                  src={snowyCornerGarlandImg}
                  alt=""
                  sizes="(max-width: 640px) 112px, 160px"
                  referrerPolicy="no-referrer"
                  className="h-auto w-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.5)]"
                />
              </div>

              {/* Scalloped Cream Vintage Photo Frame */}
              <div className="scalloped-cream-card rounded-xl border-2 border-[#F0D396] p-2 sm:p-2.5 shadow-[0_14px_30px_rgba(4,18,12,0.65)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#C79C52]/80">
                  <Image
                    src={promoMarketImg}
                    alt="Smiling Indian families and couples shopping at warmly lit local artisan wooden Christmas stalls beneath glowing golden fairy lights at Felix Plaza"
                    fill
                    sizes="(max-width: 1024px) 92vw, 440px"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Bottom-right Snowy Evergreen Berry Corner Garland */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 -right-6 sm:-bottom-8 sm:-right-8 z-20 w-28 sm:w-36 md:w-40 rotate-180 select-none"
              >
                <Image
                  src={snowyCornerGarlandImg}
                  alt=""
                  sizes="(max-width: 640px) 112px, 160px"
                  referrerPolicy="no-referrer"
                  className="h-auto w-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.5)]"
                />
              </div>
            </div>
          </div>

          {/* Right: Campaign Message, Highlights & Plan Your Visit CTA */}
          <div className="lg:col-span-7 text-center flex flex-col items-center lg:pr-6">
            {/* Clean Festive Kicker Matching SHOP LOCAL • EXPLORE MORE */}
            <p className="font-sans-body text-[11px] sm:text-xs font-bold tracking-[0.22em] text-[#F3D89B] uppercase whitespace-nowrap drop-shadow-[0_2px_6px_rgba(4,18,12,0.75)]">
              MAKE THIS CHRISTMAS SPECIAL
            </p>

            {/* DISCOVER THE FESTIVE FINDS-Matched Warm Cream Serif Headline */}
            <h2
              id="promo-banner-heading"
              className="mt-2.5 sm:mt-3 font-serif-festive text-[clamp(0.98rem,4.7vw,2.25rem)] font-extrabold leading-tight tracking-[0.05em] text-[#F3E3C3] uppercase [text-shadow:0_3px_12px_rgba(4,18,12,0.82)]"
            >
              Shop Local.
              <br />
              Celebrate Christmas.
            </h2>

            {/* Supporting Copy */}
            <p className="mt-3 max-w-lg font-sans-body text-xs sm:text-[14.5px] leading-relaxed text-[#FFF2D9]/90">
              Wrap up the Christmas magic with festive shopping, exciting
              discoveries and memorable moments at Felix Plaza.
            </p>

            {/* Three Frosted-Blur Highlight Badges */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              <div className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#FFF2D9]/25 bg-[#FFF9EC]/12 backdrop-blur-md px-3.5 py-1.5 text-xs font-semibold text-[#FFF9EC] shadow-[0_4px_14px_rgba(4,18,12,0.28)]">
                <Store className="w-3.5 h-3.5 text-[#F3D89B] shrink-0" />
                <span className="whitespace-nowrap">Local Stalls</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#FFF2D9]/25 bg-[#FFF9EC]/12 backdrop-blur-md px-3.5 py-1.5 text-xs font-semibold text-[#FFF9EC] shadow-[0_4px_14px_rgba(4,18,12,0.28)]">
                <Utensils className="w-3.5 h-3.5 text-[#F3D89B] shrink-0" />
                <span className="whitespace-nowrap">Festive Treats</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#FFF2D9]/25 bg-[#FFF9EC]/12 backdrop-blur-md px-3.5 py-1.5 text-xs font-semibold text-[#FFF9EC] shadow-[0_4px_14px_rgba(4,18,12,0.28)]">
                <Users className="w-3.5 h-3.5 text-[#F3D89B] shrink-0" />
                <span className="whitespace-nowrap">Family Fun</span>
              </div>
            </div>

            {/* Gold-Cream Primary Action */}
            <div className="mt-6">
              <button
                type="button"
                onClick={scrollToRegistration}
                className="group inline-flex items-center gap-2 rounded-[4px] border-0 bg-gradient-to-r from-[#FDE8B8] via-[#EAC376] to-[#CF9D46] px-7 py-3 text-xs sm:text-sm font-extrabold tracking-[0.12em] text-[#4A080C] uppercase shadow-[0_10px_22px_rgba(4,18,12,0.52)] hover:from-[#FFF1CC] hover:via-[#F2CF86] hover:to-[#DCA950] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF2D9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E3424] transition-all duration-150 cursor-pointer"
              >
                <span className="whitespace-nowrap">PLAN YOUR VISIT</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>

        {/* Festive Winking Gingerbread Man in Santa Hat in Bottom-Right Corner */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-2 bottom-1 sm:right-3 sm:bottom-1.5 md:right-4 md:bottom-2 z-20 w-14 sm:w-20 md:w-24 lg:w-28 rotate-[6deg] select-none"
        >
          <Image
            src={gingerbreadManImg}
            alt=""
            sizes="(max-width: 640px) 56px, (max-width: 1024px) 96px, 112px"
            referrerPolicy="no-referrer"
            className="h-auto w-full object-contain drop-shadow-[0_8px_16px_rgba(4,18,12,0.58)]"
          />
        </div>
      </motion.div>
    </section>
  );
}
