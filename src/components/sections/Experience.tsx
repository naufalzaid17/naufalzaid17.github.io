import { EXPERIENCES } from "@/constants";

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
            <article
              key={exp.id}
              className="relative border-4 border-foreground bg-card p-6 shadow-[6px_6px_0_0_var(--primary)] dark:border-ring"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="pixel-font text-sm leading-relaxed text-foreground">
                    {exp.role}
                  </h3>
                  <p className="mt-1 text-lg text-primary">
                    {exp.company}
                    {exp.via && (
                      <span className="text-muted-foreground">
                        {" "}
                        · via {exp.via}
                      </span>
                    )}
                  </p>
                </div>
                {exp.current && (
                  <span className="pixel-font w-fit border-2 border-foreground bg-success px-2 py-1 text-[0.55rem] text-success-foreground dark:border-ring">
                    NOW
                  </span>
                )}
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
                  <span
                    key={tech}
                    className="border-2 border-foreground bg-background px-2 py-1 text-sm text-foreground dark:border-ring"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
