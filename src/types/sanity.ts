import type {
  Project,
  Experience,
  ExpertiseArea,
  SkillGroup,
} from "./portfolio";

export interface SanityImage {
  _type: "image";

  asset: {
    _type: "reference";
    _ref: string;
  };

  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  };

  crop?: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
}

export interface SanityDocument {
  _id: string;
  order: number;
}

export interface SanityHero {
  intro: string | null;
  firstName: string;
  lastName: string;
  role: string;
  description: string | null;
  buttonText: string | null;
}

export interface SanityAbout {
  title: string;
  paragraphs: string[];
  avatar: SanityImage | null;
  avatarAlt: string | null;
}

export interface SanityExpertise extends ExpertiseArea, SanityDocument {}

export interface SanitySkillGroup extends SkillGroup, SanityDocument {}

export interface SanityProject
  extends
    Omit<Project, "id" | "image" | "website" | "github" | "githubLabel">,
    SanityDocument {
  image: SanityImage | null;
  imagePath: string | null;
  website: string | null;
  github: string | null;
  githubLabel: string | null;
  featured: boolean | null;
}

export interface SanityExperience
  extends Omit<Experience, "location">, SanityDocument {
  location: string | null;
}

export interface SanityJourney extends SanityDocument {
  country: string;
  subtitle: string | null;
  title: string;
  description: string;
}

export interface SanityContact {
  title: string | null;
  description: string | null;
  email: string;
  phone: string | null;
  location: string | null;
  github: string | null;
  linkedin: string | null;
  behance: string | null;
  instagram: string | null;
  website: string | null;
}

export interface SanityPortfolio {
  hero: SanityHero | null;
  about: SanityAbout | null;
  expertise: SanityExpertise[];
  skills: SanitySkillGroup[];
  projects: SanityProject[];
  experience: SanityExperience[];
  journey: SanityJourney[];
  contact: SanityContact | null;
}
