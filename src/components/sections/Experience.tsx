import { EXPERIENCES } from "@/constants";
import {
  PixelCard,
  PixelCardContent,
  PixelBadge,
} from "@/components/ui";

export const Experience = () => {
  return (
    <section id="experience" className="bg-muted px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12">
          <span className="pixel-font text-xs text-primary">// 02</span>
          <h2 className="pixel-font mt-2 text-xl text-foreground sm:text-2xl">
            Experience
          </h2>
        </div>

        <div className="space-y-8">
          {EXPERIENCES.map((exp) => (
            <PixelCard key={exp.id} font="normal">
              <PixelCardContent className="p-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="pixel-font text-sm leading-relaxed text-foreground">
                      {exp.role}
                    </h3>
                    <p className="mt-2 text-lg text-primary">
                      {exp.company}
                      {exp.via && (
                        <span className="text-muted-foreground">
                          {" "}
                          · via {exp.via}
                        </span>
                      )}
                    </p>
                  </div>
                  {exp.current && <PixelBadge>NOW</PixelBadge>}
                </div>

                <div className="mt-2 flex flex-wrap gap-x-4 text-base text-muted-foreground">
                  <span>{exp.period}</span>
                  <span>·</span>
                  <span>{exp.location}</span>
                </div>

                <ul className="mt-4 space-y-2">
                  {exp.description.map((line, i) => (
                    <li
                      key={i}
                      className="flex gap-2 text-lg leading-relaxed text-foreground"
                    >
                      <span className="mt-1 h-2 w-2 shrink-0 bg-primary" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                {exp.projects && exp.projects.length > 0 && (
                  <p className="mt-4 text-base text-muted-foreground">
                    <span className="pixel-font text-[0.55rem] text-foreground">
                      PROJECTS:{" "}
                    </span>
                    {exp.projects.join(" · ")}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <PixelBadge key={tech} font="normal" variant="outline">
                      {tech}
                    </PixelBadge>
                  ))}
                </div>
              </PixelCardContent>
            </PixelCard>
          ))}
        </div>
      </div>
    </section>
  );
};
