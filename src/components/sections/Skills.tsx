import { SKILL_GROUPS } from "@/constants";
import {
  PixelCard,
  PixelCardContent,
  PixelBadge,
} from "@/components/ui";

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
            <PixelCard key={group.title} font="normal">
              <PixelCardContent className="p-5">
                <h3 className="pixel-font mb-4 text-[0.7rem] text-primary">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <PixelBadge key={skill} font="normal" variant="secondary">
                      {skill}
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
