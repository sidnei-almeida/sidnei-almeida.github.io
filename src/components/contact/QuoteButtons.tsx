import { MessageCircle } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { whatsappHref } from '../../lib/whatsapp';
import { Button } from '../ui/Button';

type QuoteButtonsProps = {
  className?: string;
  /** Light-on-navy version for the dark contact band. */
  inverse?: boolean;
};

/**
 * The two ways to start a project: the quote form, and WhatsApp when a number
 * is set in profile.ts. Without a number only the form button shows.
 */
export function QuoteButtons({ className = '', inverse = false }: QuoteButtonsProps) {
  const { t } = useTranslation();
  const whatsapp = whatsappHref(t.whatsapp.message);

  return (
    <div className={`flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 ${className}`}>
      {/* Primary action filled, WhatsApp outlined: same height, clear order */}
      <Button href="/contact" variant="inverse" arrow className="!h-12 !px-6">
        {t.contact.btnPrimary}
      </Button>
      {whatsapp && (
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={`whatsapp-link type-button justify-center ${inverse ? 'whatsapp-link--inverse' : ''}`}
        >
          <MessageCircle className="h-4 w-4" strokeWidth={2} aria-hidden />
          {t.contact.btnWhatsapp}
        </a>
      )}
    </div>
  );
}
