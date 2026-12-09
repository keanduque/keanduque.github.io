/// <reference types="node" />

import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

import { projects } from "../src/data/projects";
import { skillCategories } from "../src/data/skills";
import { expertiseAreas } from "../src/data/expertise";
import { experiences } from "../src/data/experience";
import { journeyData } from "../src/data/journeyData";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// 1. Projects
const projectDocuments = projects.map((project, index) => {
  const { id, image, ...content } = project;

  return {
    _id: `project-${id}`,
    _type: "project",

    ...content,

    imagePath: image,
    featured: true,
    order: index + 1,
  };
});

// 2. Technical Skills
const skillDocuments = skillCategories.map((group, index) => ({
  _id: `skill-${slugify(group.title)}`,
  _type: "skillGroup",

  title: group.title,
  skills: group.skills,

  order: index + 1,
}));

// 3. Areas of Expertise
const expertiseDocuments = expertiseAreas.map((area, index) => ({
  _id: `expertise-${slugify(area.title)}`,
  _type: "expertise",

  title: area.title,
  description: area.description,

  order: index + 1,
}));

// 4. Professional Experience
const experienceDocuments = experiences.map((experience, index) => ({
  _id: `experience-${slugify(experience.company)}-${slugify(experience.role)}`,
  _type: "experience",

  company: experience.company,
  role: experience.role,
  period: experience.period,
  location: experience.location,
  highlights: experience.highlights,

  order: index + 1,
}));

// 5. Personal Journey
const journeyDocuments = journeyData.map((journey, index) => ({
  _id: `journey-${slugify(journey.country)}`,
  _type: "journey",

  country: journey.country,
  subtitle: journey.subtitle,
  title: journey.title,
  description: journey.description,

  order: index + 1,
}));

// 6. Combine all documents
const documents = [
  ...projectDocuments,
  ...skillDocuments,
  ...expertiseDocuments,
  ...experienceDocuments,
  ...journeyDocuments,
];

// Prevent accidental duplicate document IDs
const ids = documents.map((document) => document._id);

if (new Set(ids).size !== ids.length) {
  throw new Error("Duplicate document IDs detected.");
}

// 7. Generate NDJSON
const outputDirectory = resolve(process.cwd(), "migration");
const outputFile = resolve(outputDirectory, "portfolio.ndjson");

mkdirSync(outputDirectory, { recursive: true });

const ndjson =
  documents.map((document) => JSON.stringify(document)).join("\n") + "\n";

writeFileSync(outputFile, ndjson, "utf8");

// 8. Summary
console.log("\nPortfolio migration file generated successfully!\n");

console.table([
  { Module: "Projects", Documents: projectDocuments.length },
  { Module: "Skills", Documents: skillDocuments.length },
  { Module: "Expertise", Documents: expertiseDocuments.length },
  { Module: "Experience", Documents: experienceDocuments.length },
  { Module: "Journey", Documents: journeyDocuments.length },
]);

console.log(`Total documents: ${documents.length}`);
console.log(`Output: ${outputFile}`);
