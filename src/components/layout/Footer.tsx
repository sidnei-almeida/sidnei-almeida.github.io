import { ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profile } from '../../data/profile';
import { footerNav } from '../../data/navigation';
import { useTranslation } from '../../i18n/useTranslation';
import { whatsappHref } from '../../lib/whatsapp';
import { BrandMark } from '../brand/BrandMark';

const linkClass = 'text-[15px] text-ink-secondary transition-colors duration-300 hover:text-white';
const headingClass = 'type-mono mb-5 text-ink-label';

/**
 * Two bands on the page grid: information (brand, navigation, contact,
 * social) and a legal line.
 */
export function Footer() {
  const { t } = useTranslation();
  const whatsapp = whatsappHref(t.whatsapp.message);

  return (
    <footer className="w-full border-t border-line" aria-label={t.footer.ariaLabel}>
      <div className="page-container grid grid-cols-2 gap-x-8 gap-y-12 pb-16 pt-16 md:grid-cols-12 lg:pt-20">
        <div className="col-span-2 md:col-span-4">
          <BrandMark />
          <p className="mt-5 max-w-[340px] text-[15px] leading-relaxed text-ink-secondary">{t.footer.tagline}</p>
        </div>

        <nav aria-label={t.footer.navLabel} className="md:col-span-2 md:col-start-6">
          <p className={headingClass}>{t.footer.navLabel}</p>
          <ul className="site-footer-nav space-y-2.5">
            {footerNav.map((item) => (
              <li key={item.href}>
                {item.isRoute ? (
                  <Link to={item.href} className={linkClass}>
                    {t.nav[item.labelKey]}
                  </Link>
                ) : (
                  <a href={item.href} className={linkClass}>
                    {t.nav[item.labelKey]}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="order-last col-span-2 md:order-none md:col-span-3">
          <p className={headingClass}>{t.footer.contactLabel}</p>
          <ul className="site-footer-social space-y-2.5">
            <li>
              <a href={`mailto:${profile.email}`} className={linkClass} aria-label={t.footer.emailAria}>
                {profile.email}
              </a>
            </li>
            {whatsapp && (
              <li>
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  WhatsApp
                </a>
              </li>
            )}
          </ul>
        </div>

        <div className="md:col-span-2 md:col-start-11">
          <p className={headingClass}>{t.footer.socialLabel}</p>
          <ul className="site-footer-social space-y-2.5">
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass} aria-label={t.footer.linkedinAria}>
                LinkedIn ↗
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className={linkClass} aria-label={t.footer.githubAria}>
                GitHub ↗
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="page-container">
        <div className="flex flex-col gap-4 border-t border-line py-6 text-[13px] text-ink-label sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}. {t.footer.rights}
          </p>
          <div className="flex items-center gap-8">
            <p className="type-mono">{t.hero.metaBasedInValue}</p>
            <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-white">
              {t.footer.backToTop}
              <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
