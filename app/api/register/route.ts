import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

const ALLOWED_INTERESTS = new Set([
  'Apparel',
  'Footwear',
  'Home Decor',
  'Food',
  'Fun Rides',
  'Activities',
]);

const ALLOWED_GUESTS = new Set(['1', '2', '3', '4', '5', '6+']);

const MAX_BODY_BYTES = 8 * 1024;
const MAX_STORE_ENTRIES = 10000;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 8;
const MAX_RATE_LIMIT_KEYS = 5000;

interface StoredRegistration {
  passId: string;
  fullName: string;
  mobile: string;
  email: string;
  guests: string;
  interests: string[];
  city: string;
  whatsapp: string;
  createdAt: string;
}

interface RateBucket {
  count: number;
  resetAt: number;
}

// Bounded in-memory caches for active runtime instance
const registrationStore = new Map<string, StoredRegistration>();
const rateLimitStore = new Map<string, RateBucket>();

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
};

function jsonNoStore(body: unknown, status: number, extraHeaders?: Record<string, string>) {
  return NextResponse.json(body, {
    status,
    headers: {
      ...NO_STORE_HEADERS,
      ...extraHeaders,
    },
  });
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  const realIp = req.headers.get('x-real-ip')?.trim();
  return realIp || 'unknown';
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const existing = rateLimitStore.get(ip);

  if (!existing || now >= existing.resetAt) {
    if (rateLimitStore.size >= MAX_RATE_LIMIT_KEYS) {
      // Evict oldest entry to keep memory bounded
      const oldestKey = rateLimitStore.keys().next().value;
      if (oldestKey !== undefined) {
        rateLimitStore.delete(oldestKey);
      }
    }
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

function sanitizeText(raw: unknown, maxLen: number): string {
  if (typeof raw !== 'string') return '';
  return raw
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function normalizePhone(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

function isSafeWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') {
      return false;
    }
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '::1' ||
      host === '[::1]' ||
      host.endsWith('.local') ||
      host.endsWith('.internal') ||
      /^127\./.test(host) ||
      /^10\./.test(host) ||
      /^192\.168\./.test(host) ||
      /^169\.254\./.test(host) ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host) ||
      /^0\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function saveToStore(mobileKey: string, emailKey: string, record: StoredRegistration) {
  if (registrationStore.size >= MAX_STORE_ENTRIES) {
    const oldestKey = registrationStore.keys().next().value;
    if (oldestKey !== undefined) {
      registrationStore.delete(oldestKey);
    }
  }
  registrationStore.set(mobileKey, record);
  registrationStore.set(emailKey, record);
}

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get('content-type') || '';
    if (!contentType.toLowerCase().includes('application/json')) {
      return jsonNoStore(
        {
          ok: false,
          code: 'UNSUPPORTED_MEDIA_TYPE',
          message: 'Requests must use application/json.',
        },
        415
      );
    }

    const clientIp = getClientIp(req);
    const rate = checkRateLimit(clientIp);
    if (!rate.allowed) {
      return jsonNoStore(
        {
          ok: false,
          code: 'RATE_LIMITED',
          message: 'Too many registration attempts. Please try again in a few minutes.',
        },
        429,
        { 'Retry-After': String(rate.retryAfterSec) }
      );
    }

    const rawText = await req.text();
    if (Buffer.byteLength(rawText, 'utf8') > MAX_BODY_BYTES) {
      return jsonNoStore(
        {
          ok: false,
          code: 'PAYLOAD_TOO_LARGE',
          message: 'Request payload is too large.',
        },
        413
      );
    }

    let body: Record<string, unknown>;
    try {
      const parsed: unknown = JSON.parse(rawText);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return jsonNoStore(
          {
            ok: false,
            code: 'INVALID_JSON',
            message: 'Invalid registration payload.',
          },
          400
        );
      }
      body = parsed as Record<string, unknown>;
    } catch {
      return jsonNoStore(
        {
          ok: false,
          code: 'INVALID_JSON',
          message: 'Malformed JSON body.',
        },
        400
      );
    }

    // Silent bot trap (honeypot field must stay empty for real visitors)
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      return jsonNoStore(
        {
          ok: false,
          code: 'VALIDATION_ERROR',
          message: 'Unable to process this submission.',
        },
        400
      );
    }

    const fullName = sanitizeText(body.fullName, 100);
    const mobile = normalizePhone(body.mobile);
    const email = sanitizeText(body.email, 120).toLowerCase();
    const guests = sanitizeText(body.guests, 10);
    const city = sanitizeText(body.city, 100);
    const rawWhatsapp = sanitizeText(body.whatsapp, 20);
    const whatsapp = rawWhatsapp ? normalizePhone(rawWhatsapp) : '';

    const interests: string[] = Array.isArray(body.interests)
      ? Array.from(
          new Set(
            body.interests
              .filter((item): item is string => typeof item === 'string')
              .map((item) => item.trim())
              .filter((item) => ALLOWED_INTERESTS.has(item))
          )
        )
      : [];

    const errors: Record<string, string> = {};

    if (fullName.length < 2 || fullName.length > 100) {
      errors.fullName = 'Please enter your full name.';
    }
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      errors.mobile = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!ALLOWED_GUESTS.has(guests)) {
      errors.guests = 'Please select the number of guests.';
    }
    if (interests.length === 0) {
      errors.interests = 'Please select at least one carnival interest.';
    }
    if (city.length < 2 || city.length > 100) {
      errors.city = 'Please enter your city or location.';
    }
    if (whatsapp && !/^[6-9]\d{9}$/.test(whatsapp)) {
      errors.whatsapp = 'Please enter a valid 10-digit WhatsApp number.';
    }

    if (Object.keys(errors).length > 0) {
      return jsonNoStore(
        {
          ok: false,
          code: 'VALIDATION_ERROR',
          message: 'Please review the highlighted fields and try again.',
          errors,
        },
        400
      );
    }

    const mobileKey = `m:${mobile}`;
    const emailKey = `e:${email}`;

    // Duplicate registration check without exposing existing registrant PII
    if (registrationStore.has(mobileKey) || registrationStore.has(emailKey)) {
      return jsonNoStore(
        {
          ok: false,
          code: 'DUPLICATE_REGISTRATION',
          message:
            'A complimentary entry pass is already reserved with this mobile number or email address.',
        },
        409
      );
    }

    const suffix = crypto.randomBytes(3).toString('hex').toUpperCase();
    const passId = `FPCC-26-${suffix}`;

    const record: StoredRegistration = {
      passId,
      fullName,
      mobile,
      email,
      guests,
      interests,
      city,
      whatsapp: whatsapp || mobile,
      createdAt: new Date().toISOString(),
    };

    // Server-side webhook delivery with SSRF guard, HMAC signing, and strict acceptance check
    const webhookUrl = process.env.REGISTRATION_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      if (!isSafeWebhookUrl(webhookUrl)) {
        return jsonNoStore(
          {
            ok: false,
            code: 'DELIVERY_MISCONFIGURED',
            message:
              'Registration delivery is temporarily unavailable. Please try again shortly.',
          },
          503
        );
      }

      const webhookPayload = JSON.stringify({
        event: 'felix_plaza_christmas_carnival_2026',
        ...record,
      });

      const webhookHeaders: Record<string, string> = {
        'Content-Type': 'application/json',
      };

      const webhookSecret = process.env.REGISTRATION_WEBHOOK_SECRET?.trim();
      if (webhookSecret) {
        const signature = crypto
          .createHmac('sha256', webhookSecret)
          .update(webhookPayload)
          .digest('hex');
        webhookHeaders['X-Webhook-Secret'] = webhookSecret;
        webhookHeaders['X-Webhook-Signature'] = `sha256=${signature}`;
      }

      try {
        const webhookRes = await fetch(webhookUrl, {
          method: 'POST',
          headers: webhookHeaders,
          body: webhookPayload,
          signal: AbortSignal.timeout(6000),
        });

        if (!webhookRes.ok) {
          return jsonNoStore(
            {
              ok: false,
              code: 'DELIVERY_FAILED',
              message:
                'We could not confirm your reservation with our registration desk right now. Please try again.',
            },
            502
          );
        }
      } catch {
        return jsonNoStore(
          {
            ok: false,
            code: 'DELIVERY_FAILED',
            message:
              'We could not reach our registration desk right now. Please try again in a moment.',
          },
          502
        );
      }
    }

    saveToStore(mobileKey, emailKey, record);

    return jsonNoStore(
      {
        ok: true,
        passId: record.passId,
        registration: {
          passId: record.passId,
          fullName: record.fullName,
          guests: record.guests,
          interests: record.interests,
          city: record.city,
        },
      },
      201
    );
  } catch {
    return jsonNoStore(
      {
        ok: false,
        code: 'SERVER_ERROR',
        message: 'We could not complete your reservation right now. Please try again.',
      },
      500
    );
  }
}

export async function GET() {
  return jsonNoStore(
    { ok: false, code: 'METHOD_NOT_ALLOWED', message: 'Method not allowed.' },
    405,
    { Allow: 'POST' }
  );
}
