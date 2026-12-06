import { profile } from '../data/profile';

export function hasWhatsApp(): boolean {
  return profile.whatsapp.length > 0;
}

/** wa.me link with a prefilled message, or null while no number is set. */
export function whatsappHref(message: string): string | null {
  if (!hasWhatsApp()) {
    return null;
  }

  return `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(message)}`;
}
