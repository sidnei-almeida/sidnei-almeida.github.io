import { LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { navItems } from '../../data/navigation';
import { getSectionIdFromHref, useActiveSection } from '../../hooks/useActiveSection';
import { navEnter, navIndicatorTransition } from '../../lib/motion';
import type { Lang } from '../../i18n/types';
import { useTranslation } from '../../i18n/useTranslation';
import { BrandMark } from '../brand/BrandMark';
import { Button } from '../ui/Button';

const LANGS: Lang[] = ['en', 'pt', 'es'];

function LanguageSwitcher() {
  const { currentLang, setLanguage } = useTranslation();

  return (
    <div className="lang-switcher" role="group" aria-label="Language">
      {LANGS.map((lang) => (
        <button
          key={lang}
          type="button"
          onClick={() => setLanguage(lang)}
          className={`lang-btn ${currentLang === lang ? 'lang-btn--active' : ''}`}
          aria-current={currentLang === lang ? 'true' : undefined}
        >
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function NavLinkLabel({ label, isActive }: { label: string; isActive: boolean }) {
  return (
    <span className="relative inline-block">
      {label}
      {isActive && (
        <motion.span
          layoutId="nav-active-indicator"
          className="absolute -bottom-[25px] left-0 right-0 h-px bg-white"
          transition={navIndicatorTransition}
          aria-hidden
        />
      )}
    </span>
  );
}

export function Navbar() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { activeSection, isHome, pathname } = useActiveSection();
  const reduceMotion = useReducedMotion();

  // Hairline + shadow appear once the page scrolls under the bar
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function isNavActive(href: string, isRoute?: boolean) {
    if (isRoute) {
      if (href === '/') {
        return isHome && activeSection === 'home';
      }
      return pathname === href;
    }
    if (href === '/#projects' && pathname === '/projects') {
      return true;
    }
    if (!isHome) {
      return false;
    }
    return getSectionIdFromHref(href) === activeSection;
  }

  function navLinkClassName(isActive: boolean, mobile = false) {
    if (mobile) {
      return `type-nav-link rounded-lg px-3 py-2.5 transition-colors duration-300 ${
        isActive ? 'bg-white/[0.06] text-white' : 'text-ink-secondary hover:bg-white/[0.04] hover:text-white'
      }`;
    }
    return `type-nav-link relative transition-colors duration-300 ${
      isActive ? 'text-white' : 'text-ink-secondary hover:text-white'
    }`;
  }

  const links = navItems.filter((item) => item.labelKey !== 'home');

  return (
    <motion.header
      initial={reduceMotion ? false : { opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={navEnter}
      className={`sticky top-0 z-50 w-full border-b bg-navy transition-[border-color,box-shadow] duration-300 ${
        scrolled ? 'border-line' : 'border-transparent'
      }`}
    >
      <div className="site-header-bar page-container flex h-[72px] items-center justify-between gap-6">
        <BrandMark className="shrink-0" />
        <span className="mx-10 hidden h-px flex-1 bg-line lg:block" aria-hidden />

        <LayoutGroup>
          <nav className="hidden items-center gap-9 lg:flex" aria-label={t.aria.mainNav}>
            {links.map((item) => {
              const isActive = isNavActive(item.href, item.isRoute);
              const className = navLinkClassName(isActive);
              const label = t.nav[item.labelKey];
              return item.isRoute ? (
                <Link key={item.href} to={item.href} className={className} aria-current={isActive ? 'page' : undefined}>
                  <NavLinkLabel label={label} isActive={isActive} />
                </Link>
              ) : (
                <a key={item.href} href={item.href} className={className} aria-current={isActive ? 'page' : undefined}>
                  <NavLinkLabel label={label} isActive={isActive} />
                </a>
              );
            })}
          </nav>
        </LayoutGroup>

        <div className="ml-12 hidden items-center gap-6 lg:flex">
          <LanguageSwitcher />
          <Button href="/contact" className="h-10 px-4 text-[14px]">
            {t.nav.letsConnect}
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-[2px] border border-line-soft p-2 text-white lg:hidden"
          aria-label={open ? t.aria.closeMenu : t.aria.openMenu}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav className="site-mobile-nav border-t border-white/10 bg-navy lg:hidden" aria-label={t.aria.mobileNav}>
          <div className="page-container flex flex-col gap-1 py-4">
            {links.map((item) => {
              const isActive = isNavActive(item.href, item.isRoute);
              const className = navLinkClassName(isActive, true);
              const label = t.nav[item.labelKey];
              return item.isRoute ? (
                <Link
                  key={item.href}
                  to={item.href}
                  className={className}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  className={className}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </a>
              );
            })}
            <div className="px-3 py-3">
              <LanguageSwitcher />
            </div>
            <Button href="/contact" className="mt-1 w-full">
              {t.nav.letsConnect}
            </Button>
          </div>
        </nav>
      )}
    </motion.header>
  );
}
