import type { NavLabelKey } from '../i18n/types';

export type NavItem = {
  labelKey: NavLabelKey;
  href: string;
  isRoute?: boolean;
};

export const navItems: NavItem[] = [
  { labelKey: 'home', href: '/', isRoute: true },
  { labelKey: 'services', href: '/#services' },
  { labelKey: 'projects', href: '/#projects' },
  { labelKey: 'process', href: '/#process' },
  { labelKey: 'about', href: '/#about' },
  { labelKey: 'contact', href: '/contact', isRoute: true },
];

export const footerNav: NavItem[] = [
  { labelKey: 'services', href: '/#services' },
  { labelKey: 'projects', href: '/#projects' },
  { labelKey: 'process', href: '/#process' },
  { labelKey: 'about', href: '/#about' },
  { labelKey: 'contact', href: '/contact', isRoute: true },
];
