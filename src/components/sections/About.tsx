import { MapPin, Briefcase, GraduationCap, Sparkles } from "lucide-react";
import { PERSONAL_INFO } from "@/constants";
import { PixelCard, PixelCardContent } from "@/components/ui";

const facts = [
  { icon: MapPin, label: "Based in", value: "Bogor / Jakarta, ID" },
  { icon: Briefcase, label: "Now", value: "App Developer @ BNI" },
  { icon: GraduationCap, label: "Degree", value: "Informatics, Telkom Univ." },
  { icon: Sparkles, label: "Exploring", value: "AI & LLMs" },
];

export const About = () => {
  return (
    <section id="about" className="bg-background px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <span className="pixel-font text-xs text-primary">// 01</span>
          <h2 className="pixel-font mt-2 text-xl text-foreground sm:text-2xl">
            About Me
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-start">
          <PixelCard font="normal">
            <PixelCardContent className="p-6">
              <p className="text-lg leading-relaxed text-foreground">
                {PERSONAL_INFO.summary}
              </p>
            </PixelCardContent>
          </PixelCard>

          <div className="grid gap-4 sm:grid-cols-2">
            {facts.map((fact) => (
              <PixelCard key={fact.label} font="normal">
                <PixelCardContent className="p-4">
                  <fact.icon className="mb-3 h-6 w-6 text-primary" />
                  <p className="pixel-font text-[0.55rem] text-muted-foreground">
                    {fact.label}
                  </p>
                  <p className="mt-1 text-lg leading-tight text-foreground">
                    {fact.value}
                  </p>
                </PixelCardContent>
              </PixelCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
