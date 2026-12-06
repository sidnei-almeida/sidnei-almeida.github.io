import type { LucideIcon } from 'lucide-react';
import { Bot, LayoutDashboard, ScanEye, Workflow } from 'lucide-react';

export type ServiceId = 'ai' | 'systems' | 'automation' | 'vision';

export type Service = {
  id: ServiceId;
  icon: LucideIcon;
  /** A project from projects.ts that shows this service in practice. */
  proof: { projectId: string; label: string };
};

/**
 * Order matches `services.items` in locales/*.json, which holds the copy.
 * The contact form has its own, finer list (`contactForm.serviceOptions`).
 */
export const services: Service[] = [
  { id: 'ai', icon: Bot, proof: { projectId: 'docmind', label: 'DocMind' } },
  { id: 'systems', icon: LayoutDashboard, proof: { projectId: 'doqyn', label: 'DOQYN' } },
  { id: 'automation', icon: Workflow, proof: { projectId: 'pm-monitor', label: 'PM Monitor' } },
  { id: 'vision', icon: ScanEye, proof: { projectId: 'visual-anomaly', label: 'Visual Anomaly Lab' } },
];
