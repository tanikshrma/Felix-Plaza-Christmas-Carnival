import { ArrowRight, Calendar, MapPin } from 'lucide-react';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Felix+Plaza+Sector+82A+Gurugram';

export default function DestinationFooter() {
  return (
    <footer className="relative z-20 w-full overflow-hidden">
      {/* Centered Festive Destination Section */}
      <div className="relative w-full pt-6 pb-8 sm:pt-8 sm:pb-10 md:pt-10 md:pb-12">
        <div className="relative z-20 mx-auto max-w-xl px-4 sm:px-6 text-center">
          <div className="mx-auto flex flex-col items-center px-4 py-2 sm:px-6">
            <p className="font-sans-body text-[11px] sm:text-xs font-extrabold tracking-[0.22em] text-[#F3D89B] uppercase drop-shadow-[0_2px_6px_rgba(32,2,4,0.85)]">
              YOUR FESTIVE DESTINATION
            </p>

            <h2 className="mt-1.5 font-serif-festive text-[clamp(0.98rem,4.7vw,2.25rem)] font-extrabold tracking-[0.04em] text-[#FFF9EC] uppercase leading-tight drop-shadow-[0_3px_10px_rgba(32,2,4,0.85)]">
              FELIX PLAZA
            </h2>

            <div className="mt-3.5 space-y-1.5 text-[#FFF2D9]">
              <p className="inline-flex items-center justify-center gap-1.5 font-sans-body text-sm sm:text-base font-bold drop-shadow-[0_2px_6px_rgba(32,2,4,0.85)]">
                <MapPin className="w-4 h-4 text-[#F3D89B] shrink-0" />
                <span>Sector 82A, Gurugram</span>
              </p>
              <p className="flex flex-nowrap items-center justify-center gap-1.5 sm:gap-2 font-sans-body text-[clamp(10px,3.1vw,14px)] font-semibold text-[#FFF2D9]/95 whitespace-nowrap drop-shadow-[0_2px_6px_rgba(32,2,4,0.85)]">
                <span className="inline-flex items-center gap-1 sm:gap-1.5 whitespace-nowrap">
                  <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#F3D89B] shrink-0" />
                  <span>24–27 December 2026</span>
                </span>
                <span aria-hidden="true" className="text-[#D8B36A]">
                  |
                </span>
                <span className="whitespace-nowrap">12:00 PM – 10:00 PM</span>
              </p>
            </div>

            {/* Get Directions CTA */}
            <div className="mt-5">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-[4px] border-0 bg-gradient-to-r from-[#1D6646] via-[#144B34] to-[#0C3121] px-7 py-3 text-xs sm:text-sm font-bold tracking-[0.12em] text-[#FFF9EC] uppercase shadow-[0_10px_22px_rgba(25,0,2,0.52)] hover:from-[#237752] hover:via-[#195A3F] hover:to-[#103D2A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D89B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#6B070A] transition-all duration-150"
              >
                <span className="whitespace-nowrap">GET DIRECTIONS</span>
                <ArrowRight className="w-4 h-4 text-[#F3D89B] transition-transform duration-150 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Golden Hairline Divider */}
      <div className="relative z-20 mx-auto max-w-[1060px] px-6">
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-transparent via-[#D8B36A]/40 to-transparent"
        />
      </div>

      {/* Continuous Knitted Crimson Copyright Strip */}
      <div className="relative z-20 px-4 pt-4 pb-6 text-center">
        <p className="font-sans-body text-[11px] sm:text-xs text-[#FFF2D9]/90 tracking-wide drop-shadow-[0_1px_4px_rgba(20,0,2,0.75)]">
          © 2026 Felix Plaza. All rights reserved.{' '}
          <span aria-hidden="true" className="mx-1.5 text-[#D8B36A]/70">
            |
          </span>{' '}
          Designed and Marketed by{' '}
          <a
            href="https://thecreativemonk.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#FF8C24] underline underline-offset-2 decoration-[#FF8C24]/80 hover:text-[#FFA74F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8C24] rounded-xs transition-colors"
          >
            Creative Monk
          </a>
          <span className="font-bold text-[#FF8C24]">.</span>
        </p>
      </div>
    </footer>
  );
}
