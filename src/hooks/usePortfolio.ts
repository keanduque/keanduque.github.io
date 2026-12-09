import { useQuery } from "@tanstack/react-query";

import { fetchPortfolio } from "../services/portfolioService";
import { getPortfolioImage } from "../sanity/image";

import { projects as projectsFallback } from "../data/projects";
import { expertiseAreas as expertiseAreasFallback } from "../data/expertise";
import { skillCategories as skillCategoriesFallback } from "../data/skills";
import { experiences as experiencesFallback } from "../data/experience";
import { journeyData } from "../data/journeyData";

import type { Project } from "../types/portfolio";

export const PORTFOLIO_QUERY_KEY = ["portfolio"] as const;

const ENABLE_SANITY = import.meta.env.VITE_ENABLE_SANITY !== "false";

export function usePortfolio() {
  return useQuery({
    queryKey: PORTFOLIO_QUERY_KEY,
    queryFn: ({ signal }) => fetchPortfolio(signal),
    enabled: ENABLE_SANITY,
  });
}

export function useHero() {
  const query = usePortfolio();

  return {
    ...query,
    hero: ENABLE_SANITY ? (query.data?.hero ?? null) : null,
  };
}

export function useAbout() {
  const query = usePortfolio();

  return {
    ...query,
    about: ENABLE_SANITY ? (query.data?.about ?? null) : null,
  };
}

export function useContact() {
  const query = usePortfolio();

  return {
    ...query,
    contact: ENABLE_SANITY ? (query.data?.contact ?? null) : null,
  };
}

// Areas of Expertise
export function useExpertise() {
  const query = usePortfolio();

  const cmsExpertise = query.data?.expertise;

  return {
    ...query,
    expertise: ENABLE_SANITY
      ? (cmsExpertise ?? expertiseAreasFallback)
      : expertiseAreasFallback,
  };
}

// Technical Skills
export function useSkills() {
  const query = usePortfolio();

  const cmsSkills = query.data?.skills;

  return {
    ...query,
    skills: ENABLE_SANITY
      ? (cmsSkills ?? skillCategoriesFallback)
      : skillCategoriesFallback,
  };
}

// Featured Projects
export function useProjects() {
  const query = usePortfolio();

  const cmsProjects: Project[] | undefined = query.data?.projects.map(
    (project) => ({
      id: project._id.replace(/^project-/, ""),
      title: project.title,
      company: project.company,
      category: project.category,
      status: project.status,
      description: project.description,
      features: project.features,
      technologies: project.technologies,

      image: getPortfolioImage(project.image, project.imagePath),

      website: project.website ?? undefined,
      github: project.github ?? undefined,
      githubLabel: project.githubLabel ?? undefined,
    }),
  );

  return {
    ...query,
    projects: ENABLE_SANITY
      ? (cmsProjects ?? projectsFallback)
      : projectsFallback,
  };
}

// Professional Experience
export function useExperience() {
  const query = usePortfolio();

  const cmsExperience = query.data?.experience;

  return {
    ...query,
    experiences: ENABLE_SANITY
      ? (cmsExperience ?? experiencesFallback)
      : experiencesFallback,
  };
}

// Personal Journey
export function useJourney() {
  const query = usePortfolio();

  const cmsJourney = ENABLE_SANITY ? query.data?.journey : undefined;

  const journey = journeyData.map((localJourney) => {
    const cmsItem = cmsJourney?.find(
      (item) => item.country === localJourney.country,
    );

    return cmsItem ? { ...localJourney, ...cmsItem } : localJourney;
  });

  return {
    ...query,
    journey,
  };
}
