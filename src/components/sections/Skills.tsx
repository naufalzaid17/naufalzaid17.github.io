import { SKILL_GROUPS } from "@/constants";

export const Skills = () => {
  return (
    <section id="skills" className="bg-background px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12">
          <span className="pixel-font text-xs text-primary">// 03</span>
          <h2 className="pixel-font mt-2 text-xl text-foreground sm:text-2xl">
            Tech Stack
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="border-4 border-foreground bg-card p-5 shadow-[6px_6px_0_0_var(--accent)] dark:border-ring"
            >
              <h3 className="pixel-font mb-4 text-[0.7rem] text-primary">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="border-2 border-foreground bg-background px-3 py-1 text-base text-foreground transition-colors hover:bg-secondary hover:text-secondary-foreground dark:border-ring"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
