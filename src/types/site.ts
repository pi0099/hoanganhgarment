export type Stat = {
  label: string;
  value: string;
};

export type Feature = {
  title: string;
  description: string;
};

export type Step = {
  title: string;
  detail: string;
};

export type SiteContent = {
  siteName: string;
  domain: string;
  title: string;
  description: string;
  heroTagline: string;
  heroHeading: string;
  heroDescription: string;
  primaryCta: string;
  secondaryCta: string;
  trustText: string;
  stats: Stat[];
  features: Feature[];
  steps: Step[];
  footerNote: string;
};
