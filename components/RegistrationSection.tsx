'use client';

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Gift,
  AlertCircle,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Ticket,
  User,
  Users,
  X,
} from 'lucide-react';
import cozyChristmasDisplayImg from '@/src/assets/images/Cozy Christmas Gift Display.png';
import deepGreenKnitImg from '@/src/assets/images/deep-green-knit.webp';
import { EmbroideredSnowflake, RedSatinBow } from './FestiveArtwork';
import { trackCompleteRegistration } from './MetaPixel';

const INTEREST_OPTIONS = [
  'Apparel',
  'Footwear',
  'Home Decor',
  'Food',
  'Fun Rides',
  'Activities',
] as const;

const GUEST_OPTIONS = [
  { value: '1', label: '1 Guest' },
  { value: '2', label: '2 Guests' },
  { value: '3', label: '3 Guests' },
  { value: '4', label: '4 Guests' },
  { value: '5', label: '5 Guests' },
  { value: '6+', label: '6+ Guests (Family / Group)' },
];

interface ConfirmedPass {
  passId: string;
  fullName: string;
  guests: string;
  interests: string[];
  city?: string;
}

interface FormErrors {
  fullName?: string;
  mobile?: string;
  email?: string;
  guests?: string;
  interests?: string;
  city?: string;
  whatsapp?: string;
  form?: string;
}

function normalizePhoneDigits(val: string): string {
  const digits = val.replace(/\D/g, '');
  if (digits.length > 10 && digits.startsWith('91')) {
    return digits.slice(2, 12);
  }
  return digits.slice(0, 10);
}

function subscribeNoop() {
  return () => {};
}

function getIsBrowserSnapshot() {
  return true;
}

function getIsServerSnapshot() {
  return false;
}

export default function RegistrationSection() {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [guests, setGuests] = useState('');
  const [interests, setInterests] = useState<string[]>([]);
  const [city, setCity] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [sameAsMobile, setSameAsMobile] = useState(false);
  const [website, setWebsite] = useState('');

  const [guestsDropdownOpen, setGuestsDropdownOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmedPass, setConfirmedPass] = useState<ConfirmedPass | null>(null);
  const [duplicateNotice, setDuplicateNotice] = useState<string | null>(null);

  const guestsDropdownRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isBrowser = useSyncExternalStore(
    subscribeNoop,
    getIsBrowserSnapshot,
    getIsServerSnapshot
  );

  const effectiveWhatsapp = sameAsMobile ? mobile : whatsapp;
  const selectedGuestLabel =
    GUEST_OPTIONS.find((opt) => opt.value === guests)?.label ?? '';

  // Lock background page scroll while the privacy modal is open
  useEffect(() => {
    if (!privacyOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [privacyOpen]);

  // Close custom dropdowns on outside click or Escape
  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        guestsDropdownRef.current &&
        !guestsDropdownRef.current.contains(event.target as Node)
      ) {
        setGuestsDropdownOpen(false);
      }
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setGuestsDropdownOpen(false);
        setDropdownOpen(false);
        setPrivacyOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const toggleInterest = (option: string) => {
    setInterests((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
    setErrors((prev) => ({ ...prev, interests: undefined }));
  };

  const handleSameAsMobileChange = (checked: boolean) => {
    setSameAsMobile(checked);
    if (checked) {
      setWhatsapp(mobile);
      setErrors((prev) => ({ ...prev, whatsapp: undefined }));
    }
  };

  const validateClient = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const cleanMobile = normalizePhoneDigits(mobile);
    if (!/^[6-9]\d{9}$/.test(cleanMobile)) {
      next.mobile = 'Enter a valid 10-digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!guests) {
      next.guests = 'Select number of guests.';
    }
    if (interests.length === 0) {
      next.interests = 'Select at least one activity you are interested in.';
    }
    if (city.trim().length < 2) {
      next.city = 'Enter your city or location.';
    }
    const cleanWhatsapp = normalizePhoneDigits(effectiveWhatsapp);
    if (effectiveWhatsapp.trim() && !/^[6-9]\d{9}$/.test(cleanWhatsapp)) {
      next.whatsapp = 'Enter a valid 10-digit WhatsApp number.';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setDuplicateNotice(null);
    setGuestsDropdownOpen(false);
    setDropdownOpen(false);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    const cleanMobile = normalizePhoneDigits(mobile);
    const cleanEmail = email.trim().toLowerCase();

    setIsSubmitting(true);
    setErrors({});

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          mobile: cleanMobile,
          email: cleanEmail,
          guests,
          interests,
          city: city.trim(),
          whatsapp: sameAsMobile
            ? cleanMobile
            : normalizePhoneDigits(whatsapp) || '',
          website,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (response.status === 409 && data.code === 'DUPLICATE_REGISTRATION') {
          setDuplicateNotice(
            data.message ||
              'A complimentary entry pass is already reserved with this mobile number or email address.'
          );
          return;
        }
        if (data.errors) {
          setErrors(data.errors);
        } else {
          setErrors({
            form: data.message || 'Unable to complete registration. Please try again.',
          });
        }
        return;
      }

      const passData: ConfirmedPass = {
        passId: data.passId,
        fullName: data.registration.fullName,
        guests: data.registration.guests,
        interests: data.registration.interests,
        city: data.registration.city,
      };

      setConfirmedPass(passData);

      // Fire Meta Pixel CompleteRegistration strictly after confirmed server success (no PII)
      const numericGuests = parseInt(guests, 10) || 1;
      trackCompleteRegistration(numericGuests, passData.passId);
    } catch {
      setErrors({
        form: 'Network error while reserving your pass. Please check your connection and retry.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForAnotherGuest = () => {
    setConfirmedPass(null);
    setDuplicateNotice(null);
    setFullName('');
    setMobile('');
    setEmail('');
    setGuests('');
    setInterests([]);
    setCity('');
    setWhatsapp('');
    setSameAsMobile(false);
    setErrors({});
  };

  return (
    <section
      id="register"
      aria-labelledby="reserve-heading"
      className="relative z-20 mx-auto max-w-[1140px] px-4 sm:px-6 pt-10 sm:pt-14 md:pt-16 pb-12 sm:pb-16"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-6 items-stretch">
        {/* LEFT COLUMN: REGISTRATION FORM CARD */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative lg:col-span-7 flex flex-col"
        >
          {/* Realistic Glossy Red Satin Ribbon Bow at Upper-Left Corner */}
          <RedSatinBow className="pointer-events-none absolute -top-5 -left-4 sm:-top-7 sm:-left-6 z-30 w-28 sm:w-40 md:w-44 h-auto" />

          {/* Knitted Warm Cream Card with Golden Rope Frame & Embroidered Inner Stitching */}
          <div className="knit-cream-surface gold-braid-frame relative flex-1 rounded-[22px] p-5 sm:p-8 md:p-9 text-[#3D1510]">
            {/* Embroidered Inner Dashed Stitch Border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 sm:inset-3 rounded-[15px] border border-dashed border-[#C79C52]/80"
            />

            {/* Subtle Embossed Golden Snowflakes on Cream Fabric */}
            <EmbroideredSnowflake
              className="pointer-events-none absolute top-5 right-6 w-7 h-7 opacity-25"
              color="#B88A3E"
            />
            <EmbroideredSnowflake
              className="pointer-events-none absolute bottom-6 left-6 w-6 h-6 opacity-20"
              color="#B88A3E"
            />

            <div className="relative z-10">
              {/* Header — Extra top-left clearance so ribbon bow never overlaps text */}
              <div className="text-center pl-4 sm:pl-6 pr-2 pt-1">
                <p className="inline-flex items-center justify-center gap-1.5 font-sans-body text-[11px] sm:text-xs font-bold tracking-[0.16em] text-[#4A1C16] uppercase">
                  <Ticket className="w-3.5 h-3.5 text-[#A50912] shrink-0" />
                  <span>COMPLIMENTARY ENTRY PASS</span>
                </p>
                <h2
                  id="reserve-heading"
                  className="mt-1.5 font-serif-festive text-[clamp(0.98rem,4.7vw,2.25rem)] font-extrabold leading-tight tracking-[0.03em] text-[#9A0A13] uppercase"
                >
                  RESERVE YOUR PLACE
                </h2>
                <p className="mx-auto mt-2 max-w-lg font-sans-body text-xs sm:text-[13.5px] leading-relaxed text-[#4C2A20]">
                  Join us for a magical Christmas experience filled with joy, music,
                  shopping and festive activities for the whole family.
                </p>
              </div>

              {/* Confirmed Entry Pass State */}
              <AnimatePresence mode="wait">
                {confirmedPass ? (
                  <motion.div
                    key="confirmed"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.3 }}
                    className="mt-6 rounded-2xl border-2 border-[#D8B36A] bg-[#FFF9EC] p-5 sm:p-6 text-center shadow-[0_8px_24px_rgba(90,15,15,0.12)]"
                  >
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#123E2C] text-[#FFF2D9]">
                      <CheckCircle2 className="h-6 w-6 text-[#F3D89B]" />
                    </div>
                    <h3 className="mt-3 font-serif-festive text-xl sm:text-2xl font-bold text-[#9A0A13] uppercase">
                      Your Complimentary Pass is Confirmed!
                    </h3>
                    <p className="mt-1 font-sans-body text-xs sm:text-sm text-[#4C2A20]">
                      We look forward to welcoming you and your guests to Felix Plaza.
                    </p>

                    <div className="mt-4 rounded-xl border border-dashed border-[#C79C52] bg-[#FBF2DE] p-4 text-left space-y-2 text-xs sm:text-sm">
                      <div className="flex items-center justify-between gap-2 border-b border-[#D8B36A]/40 pb-2">
                        <span className="font-semibold text-[#5B2E1E]">Entry Pass ID</span>
                        <span className="font-mono-num font-bold tracking-wider text-[#9A0A13]">
                          {confirmedPass.passId}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[#5B2E1E]">Guest Name</span>
                        <span className="font-semibold text-[#2E100C]">
                          {confirmedPass.fullName}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[#5B2E1E]">Number of Guests</span>
                        <span className="font-semibold text-[#2E100C]">
                          {confirmedPass.guests}{' '}
                          {confirmedPass.guests === '1' ? 'Guest' : 'Guests'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[#5B2E1E]">Carnival Dates</span>
                        <span className="font-semibold text-[#2E100C]">
                          24–25 Dec 2026 · 12 PM – 10 PM
                        </span>
                      </div>
                      <div className="flex items-start justify-between gap-2 pt-1">
                        <span className="text-[#5B2E1E] shrink-0">Interests</span>
                        <span className="font-medium text-right text-[#2E100C]">
                          {confirmedPass.interests.join(', ')}
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=Felix+Plaza+Sector+82A+Gurugram"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-[4px] border-0 bg-gradient-to-r from-[#1D6646] via-[#144B34] to-[#0C3121] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#FFF9EC] shadow-[0_6px_16px_rgba(12,43,30,0.35)] hover:from-[#237752] hover:to-[#103D2A] transition-all"
                      >
                        <MapPin className="w-4 h-4 text-[#F3D89B]" />
                        <span>Get Venue Directions</span>
                      </a>
                      <button
                        type="button"
                        onClick={resetForAnotherGuest}
                        className="inline-flex items-center gap-1.5 rounded-[4px] border-0 bg-gradient-to-r from-[#FDE8B8] via-[#EAC376] to-[#D4A44C] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#4A080C] shadow-[0_6px_14px_rgba(98,8,14,0.18)] hover:from-[#FFF1CC] hover:to-[#E0B15A] transition-all cursor-pointer"
                      >
                        Register Another Family Member
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-5 space-y-3.5"
                  >
                    {/* Invisible anti-bot honeypot field */}
                    <input
                      type="text"
                      name="website"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />

                    {/* Form-level Duplicate or Error Banner */}
                    {duplicateNotice && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-xl border border-[#C79C52] bg-[#FFF8E6] px-3.5 py-2.5 text-xs sm:text-sm text-[#6E1A14]"
                      >
                        <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-[#A50912]" />
                        <span>{duplicateNotice}</span>
                      </div>
                    )}
                    {errors.form && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-xl border border-[#A50912]/40 bg-[#FDECEC] px-3.5 py-2.5 text-xs sm:text-sm text-[#8B0B12]"
                      >
                        <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-[#A50912]" />
                        <span>{errors.form}</span>
                      </div>
                    )}

                    {/* Row 1: Full Name & Mobile Number */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="reg-full-name"
                          className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#3D1510]"
                        >
                          <User className="w-3.5 h-3.5 text-[#A50912] shrink-0" />
                          <span>Full Name</span>
                          <span className="text-[#A50912]">*</span>
                        </label>
                        <input
                          id="reg-full-name"
                          name="fullName"
                          type="text"
                          autoComplete="name"
                          required
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            setErrors((prev) => ({ ...prev, fullName: undefined }));
                          }}
                          placeholder="Your full name"
                          className={`h-11 w-full rounded-lg border bg-[#FFFDF8] px-3.5 text-sm text-[#2A100C] placeholder:text-[#967E68] focus:outline-none focus:ring-2 focus:ring-[#A50912]/35 focus:border-[#A50912] transition-colors ${
                            errors.fullName
                              ? 'border-[#C4121D]'
                              : 'border-[#D2B078]'
                          }`}
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-[11px] font-medium text-[#A50912]">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="reg-mobile"
                          className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#3D1510]"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#A50912] shrink-0" />
                          <span>Mobile Number</span>
                          <span className="text-[#A50912]">*</span>
                        </label>
                        <input
                          id="reg-mobile"
                          name="mobile"
                          type="tel"
                          inputMode="numeric"
                          autoComplete="tel"
                          required
                          value={mobile}
                          onChange={(e) => {
                            setMobile(normalizePhoneDigits(e.target.value));
                            setErrors((prev) => ({ ...prev, mobile: undefined }));
                          }}
                          placeholder="10-digit mobile number"
                          className={`h-11 w-full rounded-lg border bg-[#FFFDF8] px-3.5 text-sm text-[#2A100C] placeholder:text-[#967E68] focus:outline-none focus:ring-2 focus:ring-[#A50912]/35 focus:border-[#A50912] transition-colors ${
                            errors.mobile ? 'border-[#C4121D]' : 'border-[#D2B078]'
                          }`}
                        />
                        {errors.mobile && (
                          <p className="mt-1 text-[11px] font-medium text-[#A50912]">
                            {errors.mobile}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Row 2: Email Address & Number of Guests */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="reg-email"
                          className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#3D1510]"
                        >
                          <Mail className="w-3.5 h-3.5 text-[#A50912] shrink-0" />
                          <span>Email Address</span>
                          <span className="text-[#A50912]">*</span>
                        </label>
                        <div className="relative">
                          <input
                            id="reg-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              setErrors((prev) => ({ ...prev, email: undefined }));
                            }}
                            placeholder="you@example.com"
                            className={`h-11 w-full rounded-lg border bg-[#FFFDF8] pl-3.5 pr-9 text-sm text-[#2A100C] placeholder:text-[#967E68] focus:outline-none focus:ring-2 focus:ring-[#A50912]/35 focus:border-[#A50912] transition-colors ${
                              errors.email
                                ? 'border-[#C4121D]'
                                : 'border-[#D2B078]'
                            }`}
                          />
                          <Mail
                            aria-hidden="true"
                            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8E765F]"
                          />
                        </div>
                        {errors.email && (
                          <p className="mt-1 text-[11px] font-medium text-[#A50912]">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div ref={guestsDropdownRef} className="relative">
                        <span
                          id="reg-guests-label"
                          className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#3D1510]"
                        >
                          <Users className="w-3.5 h-3.5 text-[#A50912] shrink-0" />
                          <span>Number of Guests</span>
                          <span className="text-[#A50912]">*</span>
                        </span>
                        <button
                          id="reg-guests"
                          type="button"
                          aria-labelledby="reg-guests-label"
                          aria-haspopup="listbox"
                          aria-expanded={guestsDropdownOpen}
                          onClick={() => {
                            setGuestsDropdownOpen((o) => !o);
                            setDropdownOpen(false);
                          }}
                          className={`flex h-11 w-full items-center justify-between gap-2 rounded-lg border bg-[#FFFDF8] px-3.5 text-left text-sm focus:outline-none focus:ring-2 focus:ring-[#A50912]/35 focus:border-[#A50912] transition-colors cursor-pointer ${
                            errors.guests
                              ? 'border-[#C4121D]'
                              : 'border-[#D2B078]'
                          }`}
                        >
                          <span
                            className={`truncate ${
                              selectedGuestLabel
                                ? 'text-[#2A100C] font-medium'
                                : 'text-[#967E68]'
                            }`}
                          >
                            {selectedGuestLabel || 'Select guests'}
                          </span>
                          <ChevronDown
                            aria-hidden="true"
                            className={`w-4 h-4 shrink-0 text-[#6B4E38] transition-transform duration-150 ${
                              guestsDropdownOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        <AnimatePresence>
                          {guestsDropdownOpen && (
                            <motion.div
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.15 }}
                              role="listbox"
                              aria-labelledby="reg-guests-label"
                              className="absolute left-0 right-0 top-full z-40 mt-1.5 rounded-xl border border-[#C79C52] bg-[#FFFDF8] p-1.5 shadow-[0_14px_30px_rgba(45,8,8,0.22)]"
                            >
                              <div className="space-y-0.5">
                                {GUEST_OPTIONS.map((opt) => {
                                  const selected = guests === opt.value;
                                  return (
                                    <button
                                      key={opt.value}
                                      type="button"
                                      role="option"
                                      aria-selected={selected}
                                      onClick={() => {
                                        setGuests(opt.value);
                                        setErrors((prev) => ({
                                          ...prev,
                                          guests: undefined,
                                        }));
                                        setGuestsDropdownOpen(false);
                                      }}
                                      className={`flex w-full items-center justify-between gap-2 rounded-[7px] px-3 py-2 text-left text-sm transition-colors cursor-pointer ${
                                        selected
                                          ? 'bg-[#FFF0D1] text-[#790709] font-semibold'
                                          : 'text-[#3D1510] hover:bg-[#FAF1E0]'
                                      }`}
                                    >
                                      <span>{opt.label}</span>
                                      {selected && (
                                        <Check className="h-4 w-4 shrink-0 text-[#A50912] stroke-[2.5]" />
                                      )}
                                    </button>
                                  );
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {errors.guests && (
                          <p className="mt-1 text-[11px] font-medium text-[#A50912]">
                            {errors.guests}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Row 3: Interested In Multi-Select Dropdown */}
                    <div ref={dropdownRef} className="relative">
                      <span
                        id="reg-interests-label"
                        className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#3D1510]"
                      >
                        <Gift className="w-3.5 h-3.5 text-[#A50912] shrink-0" />
                        <span>Interested In</span>
                        <span className="text-[#A50912]">*</span>
                      </span>
                      <button
                        type="button"
                        aria-labelledby="reg-interests-label"
                        aria-haspopup="listbox"
                        aria-expanded={dropdownOpen}
                        onClick={() => {
                          setDropdownOpen((o) => !o);
                          setGuestsDropdownOpen(false);
                        }}
                        className={`flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg border bg-[#FFFDF8] px-3.5 py-2 text-left text-sm focus:outline-none focus:ring-2 focus:ring-[#A50912]/35 focus:border-[#A50912] transition-colors cursor-pointer ${
                          errors.interests
                            ? 'border-[#C4121D]'
                            : 'border-[#D2B078]'
                        }`}
                      >
                        <span
                          className={`truncate ${
                            interests.length > 0
                              ? 'text-[#2A100C] font-medium'
                              : 'text-[#967E68]'
                          }`}
                        >
                          {interests.length > 0
                            ? interests.join(', ')
                            : 'Select activities you are interested in'}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 text-[#6B4E38] transition-transform duration-150 ${
                            dropdownOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {dropdownOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.15 }}
                            role="listbox"
                            aria-multiselectable="true"
                            className="absolute left-0 right-0 top-full z-40 mt-1.5 rounded-xl border border-[#C79C52] bg-[#FFFDF8] p-2 shadow-[0_14px_30px_rgba(45,8,8,0.22)]"
                          >
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                              {INTEREST_OPTIONS.map((option) => {
                                const selected = interests.includes(option);
                                return (
                                  <button
                                    key={option}
                                    type="button"
                                    role="option"
                                    aria-selected={selected}
                                    onClick={() => toggleInterest(option)}
                                    className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition-colors cursor-pointer ${
                                      selected
                                        ? 'bg-[#FFF0D1] text-[#790709] font-semibold'
                                        : 'text-[#3D1510] hover:bg-[#FAF1E0]'
                                    }`}
                                  >
                                    <span
                                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                                        selected
                                          ? 'border-[#A50912] bg-[#A50912] text-white'
                                          : 'border-[#C79C52] bg-white'
                                      }`}
                                    >
                                      {selected && <Check className="h-3 w-3 stroke-[3]" />}
                                    </span>
                                    <span>{option}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {errors.interests && (
                        <p className="mt-1 text-[11px] font-medium text-[#A50912]">
                          {errors.interests}
                        </p>
                      )}
                    </div>

                    {/* Row 4: City / Location & WhatsApp Number */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="reg-city"
                          className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#3D1510]"
                        >
                          <MapPin className="w-3.5 h-3.5 text-[#A50912] shrink-0" />
                          <span>City / Location</span>
                          <span className="text-[#A50912]">*</span>
                        </label>
                        <input
                          id="reg-city"
                          name="city"
                          type="text"
                          autoComplete="address-level2"
                          required
                          value={city}
                          onChange={(e) => {
                            setCity(e.target.value);
                            setErrors((prev) => ({ ...prev, city: undefined }));
                          }}
                          placeholder="e.g. Gurugram, Delhi NCR"
                          className={`h-11 w-full rounded-lg border bg-[#FFFDF8] px-3.5 text-sm text-[#2A100C] placeholder:text-[#967E68] focus:outline-none focus:ring-2 focus:ring-[#A50912]/35 focus:border-[#A50912] transition-colors ${
                            errors.city ? 'border-[#C4121D]' : 'border-[#D2B078]'
                          }`}
                        />
                        {errors.city && (
                          <p className="mt-1 text-[11px] font-medium text-[#A50912]">
                            {errors.city}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="reg-whatsapp"
                          className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#3D1510]"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#1E8E4E] shrink-0" />
                          <span>WhatsApp Number</span>
                        </label>
                        <div className="relative">
                          <MessageCircle
                            aria-hidden="true"
                            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1E8E4E]"
                          />
                          <input
                            id="reg-whatsapp"
                            name="whatsapp"
                            type="tel"
                            inputMode="numeric"
                            disabled={sameAsMobile}
                            value={effectiveWhatsapp}
                            onChange={(e) => {
                              setWhatsapp(normalizePhoneDigits(e.target.value));
                              setErrors((prev) => ({ ...prev, whatsapp: undefined }));
                            }}
                            placeholder="WhatsApp number"
                            className={`h-11 w-full rounded-lg border bg-[#FFFDF8] pl-9 pr-3.5 text-sm text-[#2A100C] placeholder:text-[#967E68] focus:outline-none focus:ring-2 focus:ring-[#A50912]/35 focus:border-[#A50912] transition-colors disabled:bg-[#F5ECD9] disabled:text-[#6E5643] ${
                              errors.whatsapp
                                ? 'border-[#C4121D]'
                                : 'border-[#D2B078]'
                            }`}
                          />
                        </div>
                        {errors.whatsapp && (
                          <p className="mt-1 text-[11px] font-medium text-[#A50912]">
                            {errors.whatsapp}
                          </p>
                        )}

                        {/* Same as mobile number checkbox */}
                        <label className="mt-2 inline-flex items-center gap-2 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={sameAsMobile}
                            onChange={(e) =>
                              handleSameAsMobileChange(e.target.checked)
                            }
                            className="h-4 w-4 rounded border-[#C79C52] accent-[#A50912] cursor-pointer"
                          />
                          <span className="text-xs font-medium text-[#4C2A20]">
                            Same as mobile number
                          </span>
                        </label>
                      </div>
                    </div>

                    {/* Primary Festive CTA Button */}
                    <div className="pt-1.5">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group relative flex w-full items-center justify-center gap-2 rounded-[4px] border-0 bg-gradient-to-r from-[#BD0E19] via-[#960811] to-[#6E050B] px-6 py-3.5 text-sm sm:text-[15px] font-bold tracking-[0.09em] text-[#FFF9EC] uppercase shadow-[0_10px_24px_rgba(98,8,14,0.42)] hover:from-[#CE111D] hover:via-[#A80A14] hover:to-[#7F070E] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A50912] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6E7C8] transition-all duration-150 disabled:opacity-75 cursor-pointer"
                      >
                        {isSubmitting ? (
                          <span className="inline-flex items-center gap-2 whitespace-nowrap">
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>RESERVING YOUR PASS...</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-2 whitespace-nowrap">
                            <span>CONFIRM RESERVATION</span>
                            <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                          </span>
                        )}
                      </button>
                    </div>

                    {/* Footer Trust & Privacy Confirmation */}
                    <div className="pt-1 text-center space-y-1.5">
                      <div className="flex flex-nowrap items-center justify-center gap-1 sm:gap-2.5 text-[clamp(9px,2.65vw,12px)] font-semibold text-[#4C2A20] whitespace-nowrap">
                        <span className="inline-flex items-center gap-1 whitespace-nowrap">
                          <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#A50912] shrink-0" />
                          <span>Free Pass Confirmation</span>
                        </span>
                        <span aria-hidden="true" className="text-[#B88A3E]">
                          |
                        </span>
                        <span className="inline-flex items-center gap-1 whitespace-nowrap">
                          <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#A50912] shrink-0" />
                          <span>24 – 25 December 2026</span>
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setPrivacyOpen(true)}
                        className="text-xs font-semibold text-[#9A0A13] underline underline-offset-2 hover:text-[#6B050B] transition-colors cursor-pointer"
                      >
                        How your contact details are used
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: CARNIVAL DETAILS CARD */}
        <motion.aside
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          aria-labelledby="carnival-details-heading"
          className="lg:col-span-5 flex flex-col"
        >
          <div
            className="gold-braid-frame relative flex flex-1 flex-col justify-between overflow-hidden rounded-[22px] bg-[#0D3321] p-5 sm:p-7"
            style={{
              backgroundImage: `radial-gradient(ellipse 88% 70% at 50% 18%, rgba(242, 224, 190, 0.19) 0%, rgba(232, 206, 164, 0.12) 52%, rgba(214, 184, 140, 0.07) 100%), radial-gradient(ellipse at 70% 25%, rgba(27, 86, 59, 0.44) 0%, rgba(16, 56, 38, 0.5) 55%, rgba(7, 29, 19, 0.58) 100%), url("${deepGreenKnitImg.src}")`,
              backgroundRepeat: 'no-repeat, no-repeat, repeat',
              backgroundSize: '100% 100%, 100% 100%, 340px auto',
            }}
          >
            {/* Inner Dashed Embroidered Gold Border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 sm:inset-3 z-0 rounded-[15px] border border-dashed border-[#D8B36A]/65"
            />

            {/* Top Content */}
            <div className="relative z-10 px-0.5 sm:px-1">
              <div className="text-center">
                <h2
                  id="carnival-details-heading"
                  className="font-serif-festive text-[clamp(0.98rem,4.7vw,2.25rem)] font-extrabold leading-tight tracking-[0.04em] text-[#F3D89B] uppercase drop-shadow-[0_2px_6px_rgba(4,18,12,0.6)]"
                >
                  CARNIVAL DETAILS
                </h2>
                <div className="mt-2 flex items-center justify-center gap-2.5">
                  <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#D8B36A]" />
                  <EmbroideredSnowflake className="w-5 h-5" color="#F3D89B" />
                  <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#D8B36A]" />
                </div>
              </div>

              {/* 2-Top + 1-Bottom Warm Beige-Tinted Frosted-Glass Event Plaques */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                {/* Dates (Top-Left) */}
                <div className="group relative flex flex-col items-center justify-between overflow-hidden rounded-xl border border-[#F0D59E]/45 bg-gradient-to-b from-[#DFC59C]/34 via-[#C4A579]/28 to-[#967953]/36 backdrop-blur-md px-3 py-4 text-center shadow-[0_10px_24px_rgba(6,18,12,0.34),inset_0_1px_0_rgba(255,244,218,0.32)] transition-all duration-200 hover:border-[#F5DDA3]/68 hover:from-[#E6CFA8]/40">
                  <div className="flex flex-col items-center">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#F3D89B]/50 bg-gradient-to-b from-[#EBD5AE]/34 to-[#9D7E55]/44 text-[#FFF4D6] shadow-[0_4px_10px_rgba(6,18,12,0.28),inset_0_1px_0_rgba(255,246,224,0.32)]">
                      <Calendar className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                    </div>
                    <span className="mt-2 font-sans-body text-[9.5px] font-bold tracking-[0.22em] text-[#F8DFA2] uppercase drop-shadow-[0_1px_3px_rgba(6,18,12,0.65)]">
                      DATES
                    </span>
                  </div>

                  <div className="mt-1.5 flex flex-col items-center">
                    <p className="font-serif-festive text-[13px] sm:text-[14px] font-extrabold leading-snug tracking-[0.02em] text-[#FFF9EC] drop-shadow-[0_1px_5px_rgba(6,16,10,0.78)]">
                      24–25 DECEMBER
                      <span className="block text-[#FBE2A4]">2026</span>
                    </p>
                    <span
                      aria-hidden="true"
                      className="my-2 h-px w-8 bg-gradient-to-r from-transparent via-[#F0D59E]/70 to-transparent"
                    />
                    <p className="font-sans-body text-[11px] sm:text-xs font-medium tracking-[0.02em] text-[#FFF0D4] drop-shadow-[0_1px_3px_rgba(6,16,10,0.65)]">
                      Thursday &amp; Friday
                    </p>
                  </div>
                </div>

                {/* Timings (Top-Right) */}
                <div className="group relative flex flex-col items-center justify-between overflow-hidden rounded-xl border border-[#F0D59E]/45 bg-gradient-to-b from-[#DFC59C]/34 via-[#C4A579]/28 to-[#967953]/36 backdrop-blur-md px-3 py-4 text-center shadow-[0_10px_24px_rgba(6,18,12,0.34),inset_0_1px_0_rgba(255,244,218,0.32)] transition-all duration-200 hover:border-[#F5DDA3]/68 hover:from-[#E6CFA8]/40">
                  <div className="flex flex-col items-center">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#F3D89B]/50 bg-gradient-to-b from-[#EBD5AE]/34 to-[#9D7E55]/44 text-[#FFF4D6] shadow-[0_4px_10px_rgba(6,18,12,0.28),inset_0_1px_0_rgba(255,246,224,0.32)]">
                      <Clock className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                    </div>
                    <span className="mt-2 font-sans-body text-[9.5px] font-bold tracking-[0.22em] text-[#F8DFA2] uppercase drop-shadow-[0_1px_3px_rgba(6,18,12,0.65)]">
                      TIMINGS
                    </span>
                  </div>

                  <div className="mt-1.5 flex flex-col items-center">
                    <p className="font-serif-festive tabular-nums text-[13px] sm:text-[14px] font-extrabold leading-snug tracking-[0.02em] text-[#FFF9EC] drop-shadow-[0_1px_5px_rgba(6,16,10,0.78)]">
                      12:00 PM
                      <span className="block text-[#FBE2A4]">– 10:00 PM</span>
                    </p>
                    <span
                      aria-hidden="true"
                      className="my-2 h-px w-8 bg-gradient-to-r from-transparent via-[#F0D59E]/70 to-transparent"
                    />
                    <p className="font-sans-body text-[11px] sm:text-xs font-medium tracking-[0.02em] text-[#FFF0D4] drop-shadow-[0_1px_3px_rgba(6,16,10,0.65)]">
                      Open All Day
                    </p>
                  </div>
                </div>

                {/* Venue (Bottom Full-Width Anchor) */}
                <div className="group col-span-2 flex items-center gap-3.5 sm:gap-4 rounded-xl border border-[#F0D59E]/45 bg-gradient-to-r from-[#DFC59C]/36 via-[#C4A579]/30 to-[#967953]/36 backdrop-blur-md px-4 sm:px-5 py-3.5 sm:py-4 shadow-[0_10px_24px_rgba(6,18,12,0.34),inset_0_1px_0_rgba(255,244,218,0.32)] transition-all duration-200 hover:border-[#F5DDA3]/68 hover:from-[#E6CFA8]/42">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#F3D89B]/50 bg-gradient-to-b from-[#EBD5AE]/34 to-[#9D7E55]/44 text-[#FFF4D6] shadow-[0_4px_10px_rgba(6,18,12,0.28),inset_0_1px_0_rgba(255,246,224,0.32)]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <span
                    aria-hidden="true"
                    className="h-9 w-px shrink-0 bg-gradient-to-b from-transparent via-[#F0D59E]/55 to-transparent"
                  />
                  <div className="min-w-0 flex-1 text-left">
                    <span className="block font-sans-body text-[9.5px] font-bold tracking-[0.22em] text-[#F8DFA2] uppercase drop-shadow-[0_1px_3px_rgba(6,18,12,0.65)]">
                      VENUE
                    </span>
                    <p className="mt-0.5 font-serif-festive text-[15px] sm:text-[16.5px] font-extrabold leading-tight tracking-[0.02em] text-[#FFF9EC] drop-shadow-[0_1px_5px_rgba(6,16,10,0.78)]">
                      Felix Plaza,
                    </p>
                    <p className="mt-0.5 font-sans-body text-xs sm:text-[13.5px] font-medium leading-snug text-[#FFF0D4] drop-shadow-[0_1px_3px_rgba(6,16,10,0.65)]">
                      Sector 82A, Gurugram
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Festive Cozy Christmas Gift Display Blended Seamlessly */}
            <div className="relative z-10 mt-6 flex items-end justify-center px-1 pt-1">
              <Image
                src={cozyChristmasDisplayImg}
                alt="Wrap Up The Christmas Magic canvas tote with knitted sweaters, Santa hat, warm glowing lamp, Christmas gifts, and ornaments"
                sizes="(max-width: 1024px) 86vw, 390px"
                referrerPolicy="no-referrer"
                className="h-auto w-full max-w-[340px] sm:max-w-[375px] object-contain drop-shadow-[0_14px_22px_rgba(3,14,9,0.58)] select-none"
              />
            </div>
          </div>
        </motion.aside>
      </div>

      {/* Privacy Details Modal — Portaled to document.body above all sections and overlays */}
      {isBrowser &&
        createPortal(
          <AnimatePresence>
            {privacyOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setPrivacyOpen(false)}
                className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.18 }}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="privacy-modal-title"
                  onClick={(e) => e.stopPropagation()}
                  className="knit-cream-surface relative w-full max-w-md rounded-2xl border-2 border-[#D8B36A] p-6 text-[#3D1510] shadow-2xl"
                >
                  <button
                    type="button"
                    aria-label="Close privacy details"
                    onClick={() => setPrivacyOpen(false)}
                    className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-[4px] text-[#6B2D24] hover:bg-[#EAD4AC] transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="flex items-start gap-2.5 pr-10">
                    <ShieldCheck className="w-6 h-6 mt-0.5 text-[#123E2C] shrink-0" />
                    <h3
                      id="privacy-modal-title"
                      className="font-serif-festive text-lg sm:text-xl font-bold leading-snug text-[#9A0A13] uppercase"
                    >
                      How Your Contact Details Are Used
                    </h3>
                  </div>

                  <div className="mt-3 space-y-2.5 font-sans-body text-sm leading-relaxed text-[#4C2A20]">
                    <p>
                      Your registration details are used exclusively to issue your
                      complimentary entry pass for the{' '}
                      <strong>Felix Plaza Christmas Carnival (24–25 December 2026)</strong>{' '}
                      and send essential event reminders via WhatsApp or email.
                    </p>
                    <p>
                      We do not sell your personal information to third parties, and we
                      never transmit your personal contact details inside ordinary
                      analytics parameters.
                    </p>
                  </div>

                  <div className="mt-5 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setPrivacyOpen(false)}
                      className="rounded-[4px] border-0 bg-gradient-to-r from-[#BD0E19] via-[#960811] to-[#6E050B] px-5 py-2 text-xs font-bold tracking-wider text-[#FFF9EC] uppercase shadow-[0_6px_14px_rgba(98,8,14,0.3)] hover:from-[#CE111D] hover:to-[#7F070E] transition-all cursor-pointer"
                    >
                      Got It
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
