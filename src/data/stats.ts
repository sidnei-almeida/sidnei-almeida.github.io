import type { LucideIcon } from 'lucide-react';
import { Bot, Languages, Layers, MonitorPlay } from 'lucide-react';
import type { Translation } from '../i18n/types';

export type Stat = {
  value: string;
  label: string;
  icon: LucideIcon;
};

export function getImpactStats(t: Translation): Stat[] {
  return [
    { value: '22+', label: t.whyMe.stats.projects, icon: Layers },
    { value: '9+', label: t.whyMe.stats.aiProducts, icon: Bot },
    { value: '100%', label: t.whyMe.stats.liveDemos, icon: MonitorPlay },
    { value: '3', label: t.whyMe.stats.languages, icon: Languages },
  ];
}
