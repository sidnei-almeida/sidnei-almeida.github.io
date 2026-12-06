/**
 * Contact and schedule details, kept free of imports so the AI agent's
 * knowledge build (scripts/build-agent-knowledge.mjs) can load it with plain Node.
 */
export const business = {
  email: 'sidnei.almeida1806@gmail.com',
  /**
   * WhatsApp number in international format, digits only (e.g. 5554999999999).
   * While empty, every WhatsApp button falls back to the contact page.
   */
  whatsapp: '5554936185585',
  /**
   * What the site says about your schedule. Keep it true: update it when your
   * workload changes, or visitors learn to ignore it.
   * - status: 'open' (taking projects now), 'limited' (few slots left) or
   *   'booked' (no new projects until nextStart)
   * - nextStart: first month a new project can start, as YYYY-MM; leave it
   *   empty to hide the "next start" line
   */
  availability: {
    status: 'limited' as 'open' | 'limited' | 'booked',
    nextStart: '2027-01',
  },
} as const;
