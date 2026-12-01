import { profile } from './profile';

export interface Certification {
  name: string;
  issuer?: string;
  /** ISO date (YYYY-MM-DD) of issue or completion, when known. */
  date?: string;
  /** Internal ranking only; never rendered. Strong and medium items appear on the resume. */
  weight: 'strong' | 'medium' | 'light';
  /** Public verification page, when the issuer provides one. */
  verifyUrl?: string;
}

/** Public proof for credentials without an issuer verification page. */
export const certificationsProofUrl = `${profile.linkedIn}/details/certifications/`;

const all: Certification[] = [
  { name: 'Dataiku Advanced Designer', issuer: 'Dataiku Academy', date: '2024-01-02', weight: 'strong', verifyUrl: 'https://verify.skilljar.com/c/zai6szgg4vx8' },
  { name: 'Dataiku Core Designer', issuer: 'Dataiku Academy', date: '2023-12-20', weight: 'strong', verifyUrl: 'https://verify.skilljar.com/c/7gzpeqk536ky' },
  { name: 'Google Analytics: Manage GA4 Data and Learn to Read Reports', issuer: 'Google Skillshop', date: '2026-01-03', weight: 'medium' },
  { name: 'Data Analytics Literacy — Skill IQ: Proficient', issuer: 'Pluralsight', date: '2022-05-22', weight: 'medium' },
  { name: 'Data Visualization Literacy — Skill IQ: Proficient', issuer: 'Pluralsight', date: '2022-05-22', weight: 'medium' },
  { name: 'Business Process Improvement', issuer: 'LinkedIn Learning', date: '2025-05-06', weight: 'light' },
  { name: 'ChatGPT and SQL', issuer: 'LinkedIn Learning', date: '2025-04-30', weight: 'light' },
  { name: 'Databricks Certified Data Engineer Associate Cert Prep: Databricks Lakehouse Platform', issuer: 'LinkedIn Learning', date: '2025-04-25', weight: 'light' },
  { name: 'Understand SQL: Explore the Power and Versatility of the SQL Database Language', issuer: 'LinkedIn Learning', date: '2025-04-25', weight: 'light' },
  { name: 'Power BI Data Analyst Associate (PL-300) Cert Prep: Designing and Developing a Power BI Data Model', issuer: 'LinkedIn Learning', date: '2025-04-23', weight: 'light' },
  { name: 'Requirements Elicitation and Analysis', issuer: 'LinkedIn Learning', date: '2025-04-10', weight: 'light' },
  { name: 'Learning REST APIs', issuer: 'LinkedIn Learning', date: '2025-04-03', weight: 'light' },
  { name: 'Programming Fundamentals: APIs and Web Services', weight: 'light' },
  { name: 'Git Essential Training', weight: 'light' },
  { name: 'ISO 9001:2015', weight: 'light' },
  { name: 'Learn Databricks GenAI', weight: 'light' },
];

const rank = { strong: 0, medium: 1, light: 2 } as const;

/** All credentials, strongest first, then newest first. */
export const certifications = [...all].sort(
  (a, b) => rank[a.weight] - rank[b.weight] || (b.date ?? '').localeCompare(a.date ?? ''),
);

/** Credentials shown on the resume and PDF. */
export const featuredCertifications = certifications.filter((c) => c.weight !== 'light');

export const certificationYear = (c: Certification) => c.date?.slice(0, 4);

/** "Issuer · Year", omitting unknown parts. */
export const certificationMeta = (c: Certification) => [c.issuer, certificationYear(c)].filter(Boolean).join(' · ');
