import { ExternalLink } from "lucide-react";
import { PROJECTS } from "@/constants";
import {
  PixelCard,
  PixelCardContent,
  PixelBadge,
  PixelButton,
} from "@/components/ui";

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
            <PixelCard
              key={project.id}
              font="normal"
              className="transition-transform hover:-translate-y-1"
            >
              <PixelCardContent className="flex h-full flex-col p-5">
                <h3 className="pixel-font text-[0.8rem] leading-relaxed text-foreground">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-primary">{project.context}</p>

                <p className="mt-3 flex-1 text-base leading-relaxed text-foreground">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <PixelBadge key={tech} font="normal" variant="outline">
                      {tech}
                    </PixelBadge>
                  ))}
                </div>

                {project.links && project.links.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-3">
                    {project.links.map((link) => (
                      <PixelButton
                        key={link.url}
                        asChild
                        variant="secondary"
                        size="sm"
                      >
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="mr-1 h-3 w-3" />
                          {link.label}
                        </a>
                      </PixelButton>
                    ))}
                  </div>
                )}
              </PixelCardContent>
            </PixelCard>
          ))}
        </div>
      </div>
    </section>
  );
};
