import { MessageCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from '../../i18n/useTranslation';
import { whatsappHref } from '../../lib/whatsapp';

/** Floating WhatsApp shortcut, shown on every page once a number is set in profile.ts. */
export function WhatsAppFab() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const href = whatsappHref(t.whatsapp.message);

  // The contact page already shows a WhatsApp button next to the form
  if (!href || pathname === '/contact') {
    return null;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-fab"
      aria-label={t.whatsapp.fabLabel}
    >
      <MessageCircle className="h-5 w-5" strokeWidth={1.75} aria-hidden />
    </a>
  );
}
