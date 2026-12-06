/**
 * Education and certifications shown on the site as proof of training.
 * Institution and certificate names stay in their original language; the
 * degree titles are localized in locales/*.json under `credentials.education`.
 */

export type EducationKey = 'usp' | 'fiap' | 'ifrs';

export type Institution = {
  key: EducationKey;
  name: string;
  url: string;
  /** Logo under public/, shown in the credentials wall. */
  logo: string;
  /** Logo height in px; wordmarks and heavy marks need different sizes to look even. */
  logoHeight: number;
};

/** Academic degrees, listed after the university certifications. */
export const institutions: Institution[] = [
  { key: 'usp', name: 'USP / ESALQ', url: 'https://www.esalq.usp.br/', logo: '/assets/logos/usp.svg', logoHeight: 26 },
  { key: 'fiap', name: 'FIAP', url: 'https://www.fiap.com.br/', logo: '/assets/logos/fiap.svg', logoHeight: 22 },
  { key: 'ifrs', name: 'IFRS', url: 'https://ifrs.edu.br/', logo: '/assets/logos/ifrs.svg', logoHeight: 34 },
];

export type Certification = {
  issuer: string;
  name: string;
  /** Issue month, 1-12. Omitted when the credential carries no issue date. */
  month?: number;
  /** Issue year. Omitted when the credential carries no issue date. */
  year?: number;
  /** Credential ID as shown on the issuer's verification page. */
  credentialId?: string;
  /** Highlighted on the site; the rest only count toward the total. */
  featured?: boolean;
};

/** Newest first. */
export const certifications: Certification[] = [
  {
    issuer: 'DeepLearning.AI',
    name: 'Transformers in Practice',
  },
  {
    issuer: 'DeepLearning.AI',
    name: 'AI Agentic Design Patterns with AutoGen',
    featured: true,
  },
  {
    issuer: 'DeepLearning.AI',
    name: 'Deep Learning Specialization',
    featured: true,
  },
  {
    issuer: 'DeepLearning.AI',
    name: 'Machine Learning Specialization',
    featured: true,
  },
  {
    issuer: 'IBM',
    name: 'IBM Generative AI Engineering',
    credentialId: '1X8KW796YTBF',
    featured: true,
  },
  {
    issuer: 'IBM',
    name: 'IBM AI Engineering',
    month: 7,
    year: 2026,
    credentialId: 'DXSVKIUYZ3AU',
    featured: true,
  },
  {
    issuer: 'MongoDB',
    name: 'MongoDB Aggregation Framework',
    month: 6,
    year: 2026,
    credentialId: 'GN3NYBXC23YU',
    featured: true,
  },
  {
    issuer: 'MongoDB',
    name: 'Introduction to MongoDB',
    month: 6,
    year: 2026,
    credentialId: 'QS2MIL0U4TRO',
  },
  {
    issuer: 'University of Michigan',
    name: 'Python 3 Programming Specialization',
    month: 2,
    year: 2026,
    credentialId: 'J6YOEDGEY6TB',
  },
  {
    issuer: 'Google Cloud Skills Boost',
    name: 'Google Cloud Data Analytics',
    month: 11,
    year: 2025,
    credentialId: '38KINR4EXG22',
    featured: true,
  },
  {
    issuer: 'University of Colorado Boulder',
    name: 'Project Management Specialization',
    month: 10,
    year: 2025,
    credentialId: 'E9NRTBJBE6ZW',
  },
  {
    issuer: 'University of Colorado Boulder',
    name: 'Agile Project Management',
    month: 10,
    year: 2025,
    credentialId: '0KLBK65KXZ49',
  },
  {
    issuer: 'University of Pennsylvania (Wharton)',
    name: 'Business Analytics',
    month: 10,
    year: 2025,
    credentialId: '612KETI8J667',
  },
  {
    issuer: 'University of Virginia',
    name: 'Business Strategy Specialization',
    month: 10,
    year: 2025,
    credentialId: '34AD6LP5L9MG',
  },
  {
    issuer: 'Google',
    name: 'Google Data Analytics Professional Certificate',
    month: 10,
    year: 2025,
    credentialId: '9IQVTJKRMW9X',
    featured: true,
  },
  {
    issuer: 'IBM',
    name: 'IBM Data Science Professional Certificate',
    month: 9,
    year: 2025,
    credentialId: 'MCEPG0BKEUHN',
    featured: true,
  },
  {
    issuer: 'Johns Hopkins University',
    name: 'Foundational Mathematics for AI',
    month: 9,
    year: 2025,
    credentialId: 'CRS9EHGL6D43',
    featured: true,
  },
  {
    issuer: 'University of Michigan',
    name: 'Statistics with Python Specialization',
    month: 9,
    year: 2025,
    credentialId: 'KJPS8PNUHK0O',
    featured: true,
  },
  {
    issuer: 'University of Pittsburgh',
    name: 'Linear Algebra and Regression Fundamentals for Data Science',
    month: 9,
    year: 2025,
    credentialId: 'FKBK9PVQANT0',
  },
  {
    issuer: 'IBM',
    name: 'IBM Machine Learning Specialist - Associate',
    month: 3,
    year: 2025,
    credentialId: 'PWID-B0236900',
    featured: true,
  },
  {
    issuer: 'IBM',
    name: 'The AI Ladder: A Framework for Deploying AI in your Enterprise',
    month: 3,
    year: 2025,
  },
  {
    issuer: 'IBM',
    name: 'Applied Data Science with Python - Level 2',
    month: 1,
    year: 2025,
    credentialId: 'PWID-B0571500',
  },
  {
    issuer: 'IBM',
    name: 'Hadoop Foundations',
    month: 1,
    year: 2025,
    credentialId: 'PWID-B0173200',
  },
  {
    issuer: 'IBM',
    name: 'Data Fundamentals',
    month: 1,
    year: 2025,
    credentialId: 'PWID-B0246400',
  },
  {
    issuer: 'EF SET',
    name: 'C2 Proficient English Certificate',
    month: 12,
    year: 2023,
    featured: true,
  },
  {
    issuer: 'Flexxo - Centro de Capacitação em TI',
    name: 'C++ Programming',
  },
];

export const featuredCertifications = certifications.filter((cert) => cert.featured);

export type IssuerGroup = 'university' | 'industry';

export type Issuer = {
  /** Must match `issuer` on the certifications it groups. */
  name: string;
  /** Shorter form for the strip, when the full name is long. */
  label?: string;
  group: IssuerGroup;
  logo: string;
  /** Logo height in px; wordmarks and heavy marks need different sizes to look even. */
  logoHeight: number;
};

/**
 * Issuers shown on the site, most recognizable first. Universities lead: to a
 * client they carry more weight than the Brazilian degrees.
 */
export const issuers: Issuer[] = [
  { name: 'Johns Hopkins University', group: 'university', logo: '/assets/logos/jhu.png', logoHeight: 34 },
  { name: 'University of Pennsylvania (Wharton)', label: 'Wharton (UPenn)', group: 'university', logo: '/assets/logos/wharton.svg', logoHeight: 38 },
  { name: 'University of Michigan', group: 'university', logo: '/assets/logos/michigan.svg', logoHeight: 26 },
  { name: 'University of Virginia', group: 'university', logo: '/assets/logos/virginia.svg', logoHeight: 34 },
  { name: 'University of Colorado Boulder', group: 'university', logo: '/assets/logos/colorado.svg', logoHeight: 32 },
  { name: 'University of Pittsburgh', group: 'university', logo: '/assets/logos/pittsburgh.svg', logoHeight: 36 },
  { name: 'IBM', group: 'industry', logo: '/assets/logos/ibm.svg', logoHeight: 26 },
  { name: 'Google', group: 'industry', logo: '/assets/logos/google.svg', logoHeight: 26 },
  { name: 'DeepLearning.AI', group: 'industry', logo: '/assets/logos/deeplearningai.png', logoHeight: 22 },
  { name: 'MongoDB', group: 'industry', logo: '/assets/logos/mongodb.svg', logoHeight: 26 },
];

export function certificationsBy(issuer: string): Certification[] {
  // "Google" also covers the Google Cloud Skills Boost credential
  return certifications.filter(
    (cert) => cert.issuer === issuer || (issuer === 'Google' && cert.issuer.startsWith('Google')),
  );
}
