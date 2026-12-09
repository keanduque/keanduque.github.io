import { useMemo, useState } from "react";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import { useProjects } from "../hooks/usePortfolio";
import { getImage } from "../utils/assets";
import type { Project } from "../types/portfolio";

const ALL_PROJECTS = "All Projects";

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden hover:border-orange-400 transition-colors flex flex-col h-full">
      {/* Project thumbnail */}
      <div className="relative h-52 bg-slate-950">
        <img
          src={getImage(project.image)}
          alt={`${project.title} screenshot`}
          loading="lazy"
          className="w-full h-full object-cover object-top"
        />

        <span className="absolute top-3 right-3 bg-orange-600 text-white text-xs rounded-full px-3 py-1">
          {project.category}
        </span>
      </div>

      {/* Project content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex flex-wrap justify-between gap-2 text-xs text-slate-400 mb-3">
          <span>{project.company}</span>
          <span>{project.status}</span>
        </div>

        <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>

        <p className="text-sm text-slate-300 leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Project features */}
        {!!project.features?.length && (
          <details className="mb-4 text-sm text-slate-300">
            <summary className="cursor-pointer text-cyan-400">
              View project details
            </summary>

            <ul className="list-disc pl-5 mt-3 space-y-2">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </details>
        )}

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.technologies?.map((technology) => (
            <span
              key={technology}
              className="text-xs px-3 py-1 bg-slate-900 rounded-lg text-slate-300 border border-slate-700"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Project links */}
        <div className="mt-auto pt-4 border-t border-slate-700 flex flex-wrap gap-4 text-sm">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-2 items-center text-orange-400 hover:text-orange-300 transition-colors"
            >
              <FaGithub size={16} />
              {project.githubLabel ?? "Source Code"}
            </a>
          )}

          {project.website && (
            <a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-2 items-center text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              <ExternalLink size={16} />
              Live Website
            </a>
          )}

          {!project.github && !project.website && (
            <span className="text-slate-400">Public preview unavailable</span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [active, setActive] = useState(ALL_PROJECTS);

  // Retrieve projects from Sanity
  const { projects } = useProjects();

  // Generate categories dynamically
  const categories = useMemo(
    () => [
      ALL_PROJECTS,
      ...new Set(projects.map((project) => project.category)),
    ],
    [projects],
  );

  // Fall back to All Projects if a category is removed from Sanity
  const activeCategory = categories.includes(active) ? active : ALL_PROJECTS;

  // Calculate project count per category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      [ALL_PROJECTS]: projects.length,
    };

    projects.forEach((project) => {
      counts[project.category] = (counts[project.category] ?? 0) + 1;
    });

    return counts;
  }, [projects]);

  // Filter projects by selected category
  const filtered = useMemo(
    () =>
      activeCategory === ALL_PROJECTS
        ? projects
        : projects.filter((project) => project.category === activeCategory),
    [projects, activeCategory],
  );

  return (
    <section id="projects" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6 max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
          Featured Projects
        </h2>

        <div className="h-1 w-24 bg-gradient-to-r from-orange-400 to-cyan-400 mx-auto rounded-full mb-8" />

        <p className="text-slate-400 text-center max-w-3xl mx-auto mb-10">
          A selection of professional and personal projects in web development,
          GIS, e-commerce and CMS.
        </p>

        {/* Category filters */}
        <div
          className="flex flex-wrap justify-center gap-3 mb-8"
          role="group"
          aria-label="Filter projects"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActive(category)}
              className={`px-4 py-2 rounded-lg border text-sm transition-colors ${
                activeCategory === category
                  ? "bg-orange-600 border-orange-600 text-white"
                  : "bg-slate-800 border-slate-700 text-slate-300 hover:border-orange-400"
              }`}
            >
              {category} ({categoryCounts[category] ?? 0})
            </button>
          ))}
        </div>

        {/* Project count */}
        <p aria-live="polite" className="text-sm text-slate-400 mb-5">
          Showing {filtered.length} of {projects.length} projects
        </p>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-slate-400 py-12">
            No projects available.
          </p>
        )}

        <p className="text-xs text-slate-400 text-center mt-10">
          Professional projects were delivered as part of teams. Proprietary
          code is not included in public samples. Live websites may have changed
          since my contributions.
        </p>
      </div>
    </section>
  );
}
