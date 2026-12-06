import { profile } from '../data/profile';
import { interpolate } from '../i18n/helpers';
import type { Lang, Translation } from '../i18n/types';
import { whatsappHref } from './whatsapp';

export type AvailabilityStatus = typeof profile.availability.status;

export type Availability = {
  status: AvailabilityStatus;
  /** "Limited availability", "Fully booked"… */
  label: string;
  /** "Next start: January 2027", or null when no month is set. */
  nextStart: string | null;
  /** Where "Check my schedule" goes: WhatsApp when a number is set, else the form. */
  checkHref: string;
};

/** Written out in full: Tailwind only keeps class names it finds verbatim in source. */
export const AVAILABILITY_DOT_CLASS: Record<AvailabilityStatus, string> = {
  open: 'availability-dot availability-dot--open',
  limited: 'availability-dot availability-dot--limited',
  booked: 'availability-dot availability-dot--booked',
};

const LOCALE_TAGS: Record<Lang, string> = { en: 'en-US', pt: 'pt-BR', es: 'es-ES' };

function formatMonth(yearMonth: string, lang: Lang): string | null {
  const match = /^(\d{4})-(\d{2})$/.exec(yearMonth);

  if (!match) {
    return null;
  }

  // Day 15 at noon UTC keeps the month stable in every time zone
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, 15, 12));
  return new Intl.DateTimeFormat(LOCALE_TAGS[lang], { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
}

export function getAvailability(t: Translation, lang: Lang): Availability {
  const { status, nextStart } = profile.availability;
  const month = nextStart ? formatMonth(nextStart, lang) : null;

  return {
    status,
    label: t.availability.status[status],
    // While taking projects now, a future start month would contradict the label
    nextStart: month && status !== 'open' ? interpolate(t.availability.nextStart, { month }) : null,
    checkHref: whatsappHref(t.whatsapp.scheduleMessage) ?? '/contact',
  };
}
