import React from 'react';
import Image from 'next/image';
import knittedGarlandImg from '@/src/assets/images/Cream and Red Knitted Snowflake Garland.png';
import evergreenBranchImg from '@/src/assets/images/Evergreen Branch with Red Berries.png';
import hangingBellImg from '@/src/assets/images/Hanging Golden Bell with Twisted Cord.png';
import goldInfinityDividerImg from '@/src/assets/images/Golden Embroidered Infinity Divider.png';
import knittedSnowflakeImg from '@/src/assets/images/Cream Knitted Yarn Snowflake.png';
import glossyRedBowImg from '@/src/assets/images/Glossy Red Satin Ribbon Bow.png';
import whiteSnowflakeIconImg from '@/src/assets/images/White Six-Pointed Snowflake Icon.png';

export function EmbroideredSnowflake({
  className = 'w-5 h-5',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-block shrink-0 select-none ${className}`}
    >
      <Image
        src={knittedSnowflakeImg}
        alt=""
        fill
        sizes="40px"
        referrerPolicy="no-referrer"
        className="object-contain drop-shadow-[0_2px_5px_rgba(25,0,2,0.45)]"
      />
    </span>
  );
}

export function GoldFlourish({
  flip = false,
  className = 'w-14 sm:w-20 md:w-24 h-auto',
}: {
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`relative shrink-0 select-none ${className} ${flip ? '-scale-x-100' : ''}`}
    >
      <Image
        src={goldInfinityDividerImg}
        alt=""
        sizes="(max-width: 640px) 56px, 96px"
        referrerPolicy="no-referrer"
        className="h-auto w-full object-contain drop-shadow-[0_2px_6px_rgba(25,0,2,0.55)]"
      />
    </div>
  );
}

export function SectionBridge() {
  return (
    <div
      aria-hidden="true"
      className="relative z-20 mx-auto flex max-w-[1140px] items-center justify-center gap-3 sm:gap-4 px-4 sm:px-6 py-2 sm:py-3 select-none"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D8B36A]/45 to-[#D8B36A]/75" />
      <GoldFlourish className="w-10 sm:w-14 h-auto opacity-85" />
      <EmbroideredSnowflake className="w-4 h-4 sm:w-5 sm:h-5 opacity-90" />
      <GoldFlourish flip className="w-10 sm:w-14 h-auto opacity-85" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#D8B36A]/45 to-[#D8B36A]/75" />
    </div>
  );
}

export function NordicTopBorder() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 -top-1 sm:-top-1.5 md:-top-2 z-10 flex w-full justify-between overflow-hidden select-none opacity-55 sm:opacity-60"
      style={{
        maskImage:
          'linear-gradient(to bottom, black 0%, black 76%, rgba(0,0,0,0.45) 92%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to bottom, black 0%, black 76%, rgba(0,0,0,0.45) 92%, transparent 100%)',
      }}
    >
      {/* Left knitted snowflake garland segment */}
      <div className="relative -ml-2 sm:-ml-3 w-[42%] sm:w-[38%] md:w-[35%] max-w-[460px] shrink-0">
        <Image
          src={knittedGarlandImg}
          alt=""
          sizes="(max-width: 768px) 42vw, 460px"
          referrerPolicy="no-referrer"
          className="h-auto w-full object-contain object-top brightness-[1.04] contrast-[0.96]"
        />
      </div>

      {/* Right mirrored knitted snowflake garland segment */}
      <div className="relative -mr-2 sm:-mr-3 w-[42%] sm:w-[38%] md:w-[35%] max-w-[460px] shrink-0 -scale-x-100">
        <Image
          src={knittedGarlandImg}
          alt=""
          sizes="(max-width: 768px) 42vw, 460px"
          referrerPolicy="no-referrer"
          className="h-auto w-full object-contain object-top brightness-[1.04] contrast-[0.96]"
        />
      </div>
    </div>
  );
}

export function PineAndBellsCorner({
  side,
}: {
  side: 'left' | 'right';
}) {
  const isRight = side === 'right';
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -top-1 sm:-top-1.5 md:-top-2 z-20 overflow-visible select-none ${
        isRight
          ? '-right-2 sm:-right-3 md:-right-4'
          : '-left-2 sm:-left-3 md:-left-4'
      } w-28 sm:w-40 md:w-48 lg:w-56 xl:w-64`}
    >
      <div className={`relative w-full overflow-visible ${isRight ? '-scale-x-100' : ''}`}>
        {/* Outer Lower Hanging Golden Bell — Large & Prominent */}
        <div className="animate-bell-sway absolute left-[5%] top-[36%] z-10 w-[42%] sm:w-[44%] md:w-[45%] drop-shadow-[0_12px_18px_rgba(20,0,2,0.62)]">
          <Image
            src={hangingBellImg}
            alt=""
            sizes="(max-width: 640px) 68px, (max-width: 1024px) 120px, 155px"
            referrerPolicy="no-referrer"
            className="h-auto w-full object-contain"
          />
        </div>

        {/* Inner Higher Hanging Golden Bell — Clearly Visible Below Upper Branch */}
        <div className="animate-bell-sway-slow absolute left-[42%] top-[18%] z-10 w-[35%] sm:w-[37%] md:w-[38%] drop-shadow-[0_12px_18px_rgba(20,0,2,0.58)]">
          <Image
            src={hangingBellImg}
            alt=""
            sizes="(max-width: 640px) 58px, (max-width: 1024px) 100px, 130px"
            referrerPolicy="no-referrer"
            className="h-auto w-full object-contain"
          />
        </div>

        {/* Top-Layer Realistic Evergreen Pine Branch with Red Berries */}
        <div className="relative z-20 w-full drop-shadow-[0_10px_18px_rgba(18,0,2,0.55)]">
          <Image
            src={evergreenBranchImg}
            alt=""
            sizes="(max-width: 640px) 150px, (max-width: 1024px) 260px, 340px"
            referrerPolicy="no-referrer"
            className="h-auto w-full object-contain object-top-left"
          />
        </div>
      </div>
    </div>
  );
}

export function RedSatinBow({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`select-none ${className}`}>
      <Image
        src={glossyRedBowImg}
        alt=""
        sizes="(max-width: 640px) 128px, 190px"
        referrerPolicy="no-referrer"
        className="h-auto w-full object-contain drop-shadow-[0_10px_18px_rgba(32,2,4,0.48)]"
      />
    </div>
  );
}

const SNOW_DOTS = [
  { left: '6%', size: 4, duration: '14s', delay: '0s', opacity: 0.45 },
  { left: '16%', size: 3, duration: '18s', delay: '-4s', opacity: 0.35 },
  { left: '28%', size: 5, duration: '16s', delay: '-8s', opacity: 0.4 },
  { left: '42%', size: 3, duration: '20s', delay: '-2s', opacity: 0.3 },
  { left: '57%', size: 4, duration: '15s', delay: '-6s', opacity: 0.42 },
  { left: '71%', size: 3, duration: '19s', delay: '-11s', opacity: 0.32 },
  { left: '84%', size: 5, duration: '17s', delay: '-5s', opacity: 0.45 },
  { left: '93%', size: 3, duration: '13s', delay: '-9s', opacity: 0.38 },
];

const SNOWFLAKE_ICONS = [
  { left: '4%', size: 18, duration: '19s', delay: '-2s', opacity: 0.55 },
  { left: '14%', size: 13, duration: '23s', delay: '-11s', opacity: 0.42 },
  { left: '25%', size: 21, duration: '17s', delay: '-6s', opacity: 0.58 },
  { left: '38%', size: 15, duration: '21s', delay: '-15s', opacity: 0.45 },
  { left: '51%', size: 19, duration: '20s', delay: '-4s', opacity: 0.52 },
  { left: '64%', size: 14, duration: '24s', delay: '-13s', opacity: 0.4 },
  { left: '76%', size: 22, duration: '18s', delay: '-8s', opacity: 0.6 },
  { left: '87%', size: 16, duration: '22s', delay: '-17s', opacity: 0.48 },
  { left: '95%', size: 14, duration: '16s', delay: '-3s', opacity: 0.45 },
];

export function SnowfallOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {SNOW_DOTS.map((flake, idx) => (
        <span
          key={`dot-${idx}`}
          className={`animate-snow-drift will-change-transform absolute -top-3 rounded-full bg-[#FFF9EC] ${
            idx % 2 === 1 ? 'hidden sm:block' : ''
          }`}
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
          }}
        />
      ))}
      {SNOWFLAKE_ICONS.map((flake, idx) => (
        <span
          key={`icon-${idx}`}
          className={`animate-snowflake-drift will-change-transform absolute -top-8 select-none ${
            idx % 2 === 1 ? 'hidden sm:block' : ''
          }`}
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
          }}
        >
          <Image
            src={whiteSnowflakeIconImg}
            alt=""
            fill
            sizes="24px"
            referrerPolicy="no-referrer"
            className="object-contain drop-shadow-[0_1px_4px_rgba(255,255,255,0.45)]"
            style={{ opacity: flake.opacity }}
          />
        </span>
      ))}
    </div>
  );
}
