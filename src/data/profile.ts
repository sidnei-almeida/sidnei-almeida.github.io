import { business } from './business';
import { HERO_PORTRAIT } from './criticalAssets';

export const profile = {
  name: 'Sidnei Almeida',
  // email, whatsapp and availability live in business.ts
  ...business,
  github: 'https://github.com/sidnei-almeida',
  linkedin: 'https://www.linkedin.com/in/saaelmeida93/',
  profileImage: HERO_PORTRAIT.src,
  formspreeEndpoint: 'https://formspree.io/f/xgvnlaow',
} as const;
