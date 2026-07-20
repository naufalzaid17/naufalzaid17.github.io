import { ExternalLink } from "lucide-react";
import { PROJECTS } from "@/constants";

export const Projects = () => {
  return (
    <section id="projects" className="bg-muted px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <span className="pixel-font text-xs text-primary">// 04</span>
          <h2 className="pixel-font mt-2 text-xl text-foreground sm:text-2xl">
            Featured Projects
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="flex flex-col border-4 border-foreground bg-card p-5 shadow-[6px_6px_0_0_var(--primary)] transition-transform hover:-translate-y-1 dark:border-ring"
            >
              <h3 className="pixel-font text-[0.8rem] leading-relaxed text-foreground">
                {project.title}
              </h3>
              <p className="mt-2 text-sm text-primary">{project.context}</p>

              <p className="mt-3 flex-1 text-base leading-relaxed text-foreground">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="border-2 border-foreground bg-background px-2 py-0.5 text-sm text-foreground dark:border-ring"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.links && project.links.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-3">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pixel-font inline-flex items-center gap-1 border-2 border-foreground bg-secondary px-3 py-1 text-[0.55rem] text-secondary-foreground transition-transform hover:-translate-y-0.5 dark:border-ring"
                    >
                      <ExternalLink className="h-3 w-3" />
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
