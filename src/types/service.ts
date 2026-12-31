export interface ServiceTextItem {
  title: string;
  description: string;
}

export interface ServiceDeepDiveItem {
  eyebrow?: string;
  title: string;
  description: string;
}

export interface ServiceMeta {
  title: string;
  description: string;
  keywords: string[];
}

export interface ServicePlatformPageData {
  slug: string;
  meta: ServiceMeta;
  hero: {
    eyebrow: string;
    heading: string;
    subHeading: string;
    summary: string;
    image: string;
    alt: string;
  };
  capabilities: ServiceTextItem[];
  deepDiveSectionLabel: string;
  deepDives: ServiceDeepDiveItem[];
  closing: {
    eyebrow: string;
    heading: string;
    pillars: ServiceTextItem[];
  };
}

export interface ServiceSolutionPageData {
  slug: string;
  meta: ServiceMeta;
  hero: {
    eyebrow: string;
    heading: string;
    subHeading: string;
    image: string;
    alt: string;
  };
  highlights: ServiceTextItem[];
  expertiseHeading: string;
  expertiseItems: ServiceTextItem[];
  closingBanner: string;
}
