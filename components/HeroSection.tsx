'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';
import felixLogoImg from '@/src/assets/images/felix.png';
import christmasCarnivalLogoImg from '@/src/assets/images/Christmas carnival logo (2).png';
import snowyLanternTableauImg from '@/src/assets/images/Snowy Christmas Lantern Gift Tableau.png';
import snowyCabinReindeerImg from '@/src/assets/images/Festive Snowy Cabin and Reindeer Lights.png';
import CountdownTimer from './CountdownTimer';
import {
  EmbroideredSnowflake,
  GoldFlourish,
  NordicTopBorder,
  PineAndBellsCorner,
} from './FestiveArtwork';

export default function HeroSection() {
  return (
    <section
      aria-label="Felix Plaza Christmas Carnival Hero"
      className="relative flex h-[100svh] min-h-[630px] sm:min-h-[680px] w-full flex-col items-center justify-center overflow-hidden pt-14 pb-16 sm:pt-12 sm:pb-14 md:py-10"
    >
      {/* Embroidered Top Fair Isle Nordic Border */}
      <NordicTopBorder />

      {/* Left & Right Pine Boughs with Swaying Golden Bells */}
      <PineAndBellsCorner side="left" />
      <PineAndBellsCorner side="right" />

      {/* Transparent Bottom-Left Snowy Lantern, Pine Trees & Gifts Tableau */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 z-10 w-[40%] sm:w-[42%] md:w-[38%] lg:w-[36%] max-w-[540px] select-none"
        style={{
          maskImage:
            'linear-gradient(to bottom, black 0%, black 74%, rgba(0,0,0,0.45) 88%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, black 0%, black 74%, rgba(0,0,0,0.45) 88%, transparent 100%)',
        }}
      >
        <Image
          src={snowyLanternTableauImg}
          alt=""
          sizes="(max-width: 640px) 40vw, (max-width: 1024px) 40vw, 540px"
          referrerPolicy="no-referrer"
          className="h-auto w-full object-contain object-bottom-left opacity-80 sm:opacity-100"
        />
      </div>

      {/* Transparent Bottom-Right Snowy Christmas Cabin & Glowing Reindeer Tableau */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 z-10 w-[42%] sm:w-[43%] md:w-[39%] lg:w-[37%] max-w-[560px] select-none"
        style={{
          maskImage:
            'linear-gradient(to bottom, black 0%, black 74%, rgba(0,0,0,0.45) 88%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, black 0%, black 74%, rgba(0,0,0,0.45) 88%, transparent 100%)',
        }}
      >
        <Image
          src={snowyCabinReindeerImg}
          alt=""
          sizes="(max-width: 640px) 42vw, (max-width: 1024px) 41vw, 560px"
          referrerPolicy="no-referrer"
          className="h-auto w-full object-contain object-bottom-right opacity-80 sm:opacity-100"
        />
      </div>

      {/* Centered Campaign Poster Content */}
      <div className="relative z-20 mx-auto w-full max-w-4xl px-3.5 sm:px-6 text-center">
        {/* 1. Original White Felix Plaza Logo & PRESENTS */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          <Image
            src={felixLogoImg}
            alt="Felix Plaza"
            priority
            sizes="(max-width: 640px) 82px, (max-width: 1024px) 94px, 106px"
            referrerPolicy="no-referrer"
            className="h-auto w-[82px] sm:w-[94px] lg:w-[106px] object-contain drop-shadow-[0_4px_12px_rgba(30,2,4,0.65)] select-none"
          />

          {/* 2. PRESENTS */}
          <div className="mt-2 sm:mt-1.5 flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-px w-6 sm:w-8 bg-gradient-to-r from-transparent to-[#F3D89B]/70" />
            <p className="font-sans-body text-[11px] font-bold tracking-[0.34em] sm:tracking-[0.38em] text-[#F3D89B] uppercase drop-shadow-[0_1px_4px_rgba(25,0,2,0.85)]">
              PRESENTS
            </p>
            <span aria-hidden="true" className="h-px w-6 sm:w-8 bg-gradient-to-l from-transparent to-[#F3D89B]/70" />
          </div>
        </motion.div>

        {/* 3. GURUGRAM'S FAVOURITE */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3 flex justify-center"
        >
          <span className="inline-flex items-center justify-center rounded-[7px] bg-gradient-to-r from-[#1A5D3F] via-[#134630] to-[#0B2D1F] px-4 sm:px-5 py-1.5 font-sans-body text-[11px] sm:text-xs font-extrabold tracking-[0.2em] sm:tracking-[0.22em] text-[#FFF4D6] uppercase whitespace-nowrap shadow-[0_6px_16px_rgba(20,0,2,0.45)]">
            GURUGRAM&apos;S FAVOURITE
          </span>
        </motion.div>

        {/* 4. CHRISTMAS SHOPPING SPOT — Inline with Flanking Golden Dividers */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="mt-2.5 sm:mt-2 flex items-center justify-center gap-2 sm:gap-3.5"
        >
          <GoldFlourish className="hidden sm:block w-14 md:w-20 h-auto" />
          <h1 className="font-serif-festive font-extrabold uppercase tracking-[0.03em] sm:tracking-[0.07em] leading-tight text-[#F3E3C3] [text-shadow:0_3px_12px_rgba(32,2,4,0.8)] text-[clamp(0.98rem,4.7vw,2.25rem)] whitespace-nowrap">
            CHRISTMAS SHOPPING SPOT
          </h1>
          <GoldFlourish flip className="hidden sm:block w-14 md:w-20 h-auto" />
        </motion.div>

        {/* 5. Original Christmas Carnival Red & Gold Gift Tag Artwork */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3 sm:mt-3.5 flex justify-center"
        >
          <Image
            src={christmasCarnivalLogoImg}
            alt="Christmas Carnival"
            priority
            sizes="(max-width: 640px) 84vw, (max-width: 1024px) 390px, 440px"
            referrerPolicy="no-referrer"
            className="h-auto w-[84%] max-w-[305px] max-h-[25svh] sm:max-h-none sm:w-[84%] sm:max-w-[385px] lg:max-w-[435px] -translate-x-[14px] sm:-translate-x-[20px] object-contain drop-shadow-[0_14px_28px_rgba(25,0,2,0.58)] select-none"
          />
        </motion.div>

        {/* 6. Enjoy Fun Rides & Activities */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3.5 sm:mt-4 flex items-center justify-center gap-2.5 sm:gap-3"
        >
          <EmbroideredSnowflake className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" color="#FFF2D9" />
          <p className="font-serif-festive text-[clamp(0.92rem,4.5vw,1.35rem)] font-bold tracking-[0.02em] sm:tracking-[0.03em] text-[#FFF8E8] whitespace-nowrap drop-shadow-[0_2px_8px_rgba(25,0,2,0.88)]">
            Enjoy Fun Rides &amp; Activities
          </p>
          <EmbroideredSnowflake className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" color="#FFF2D9" />
        </motion.div>

        {/* 7. Live Countdown Timer */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4"
        >
          <CountdownTimer />
        </motion.div>

        {/* 8. Venue Location Signature Below Counter */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 flex items-center justify-center gap-2 sm:gap-2.5"
        >
          <span
            aria-hidden="true"
            className="hidden sm:block h-px w-8 bg-gradient-to-r from-transparent to-[#F3D89B]/70"
          />
          <p className="inline-flex items-center justify-center gap-1.5 font-sans-body text-[clamp(10px,3.1vw,13px)] font-semibold uppercase tracking-[0.08em] sm:tracking-[0.14em] text-[#FFF6E3] whitespace-nowrap drop-shadow-[0_2px_6px_rgba(20,0,2,0.9)]">
            <MapPin className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#F3D89B] shrink-0" />
            <span>Felix Plaza, Sector 82A, Gurugram</span>
          </p>
          <span
            aria-hidden="true"
            className="hidden sm:block h-px w-8 bg-gradient-to-l from-transparent to-[#F3D89B]/70"
          />
        </motion.div>
      </div>
    </section>
  );
}
