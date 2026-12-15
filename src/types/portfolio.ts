export interface SiteMetadata {
  title: string;
  description: string;
  siteUrl: string;
  locale: string;
  ogImage: string;
}

export interface PersonalProfile {
  name: string;
  firstName: string;
  lastName: string;
  role: string;
  eyebrow: string;
  tagline: string;
  location: string;
  availability: string;
  email: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  platform: "email" | "instagram" | "linkedin";
}

export interface EditorialImage {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  objectPosition?: "object-top" | "object-center" | "object-bottom";
}

export interface HeroMetric {
  label: string;
  value: string;
}

export interface HeroContent {
  eyebrow: string;
  specialty: string;
  intro: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  portrait: EditorialImage;
  supportingImage: EditorialImage;
  metrics: HeroMetric[];
  editionLabel: string;
}

export interface ProjectGalleryImage extends EditorialImage {
  aspectClass: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  category: string;
  year: string;
  client: string;
  role: string;
  timeline: string;
  summary: string;
  thumbnail: string;
  thumbnailAlt: string;
  thumbnailWidth: number;
  thumbnailHeight: number;
  thumbnailPosition?: "object-top" | "object-center" | "object-bottom";
  aspectClass: string;
  layoutClass: string;
  challenge: string;
  approach: string;
  outcome: string;
  deliverables: string[];
  gallery: ProjectGalleryImage[];
}

export interface AboutFact {
  label: string;
  value: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location: string;
}

export interface AboutContent {
  eyebrow: string;
  headline: string;
  paragraphs: string[];
  primaryImage: EditorialImage;
  supportingImage: EditorialImage;
  facts: AboutFact[];
  experience: ExperienceItem[];
}

export interface ExpertiseItem {
  index: string;
  title: string;
  summary: string;
  capabilities: string[];
  icon: "compass" | "layout" | "aperture" | "layers";
}

export interface ContactContent {
  eyebrow: string;
  headline: string;
  description: string;
  primaryCtaLabel: string;
  mailtoSubject: string;
}

export interface PortfolioConfig {
  site: SiteMetadata;
  profile: PersonalProfile;
  navigation: {
    links: NavLink[];
    cta: NavLink;
  };
  hero: HeroContent;
  selectedWorks: {
    eyebrow: string;
    headline: string;
    description: string;
    projects: Project[];
  };
  about: AboutContent;
  expertise: {
    eyebrow: string;
    headline: string;
    description: string;
    studioImage: EditorialImage;
    items: ExpertiseItem[];
  };
  contact: ContactContent;
  socials: SocialLink[];
}
