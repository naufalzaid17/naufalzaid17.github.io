import { GraduationCap, Award, Users } from "lucide-react";
import { CERTIFICATIONS, EDUCATION, ORGANIZATIONS } from "@/constants";
import { PixelCard, PixelCardContent } from "@/components/ui";

export const Education = () => {
  return (
    <section id="education" className="bg-background px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <span className="pixel-font text-xs text-primary">// 05</span>
          <h2 className="pixel-font mt-2 text-xl text-foreground sm:text-2xl">
            Education & More
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Education */}
          <PixelCard font="normal">
            <PixelCardContent className="p-5">
              <div className="mb-4 flex items-center gap-2">
                <GraduationCap className="h-6 w-6 text-primary" />
                <h3 className="pixel-font text-[0.65rem] text-foreground">
                  Education
                </h3>
              </div>
              <ul className="space-y-4">
                {EDUCATION.map((edu) => (
                  <li key={edu.institution}>
                    <p className="text-lg leading-tight text-foreground">
                      {edu.institution}
                    </p>
                    <p className="text-base text-primary">{edu.program}</p>
                    <p className="text-sm text-muted-foreground">
                      {edu.period}
                      {edu.detail ? ` · ${edu.detail}` : ""}
                    </p>
                  </li>
                ))}
              </ul>
            </PixelCardContent>
          </PixelCard>

          {/* Certifications */}
          <PixelCard font="normal">
            <PixelCardContent className="p-5">
              <div className="mb-4 flex items-center gap-2">
                <Award className="h-6 w-6 text-primary" />
                <h3 className="pixel-font text-[0.65rem] text-foreground">
                  Certifications
                </h3>
              </div>
              <ul className="space-y-4">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.name}>
                    <p className="text-lg leading-tight text-foreground">
                      {cert.name}
                    </p>
                    {cert.issuer && (
                      <p className="text-sm text-muted-foreground">
                        {cert.issuer}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </PixelCardContent>
          </PixelCard>

          {/* Organizations */}
          <PixelCard font="normal">
            <PixelCardContent className="p-5">
              <div className="mb-4 flex items-center gap-2">
                <Users className="h-6 w-6 text-primary" />
                <h3 className="pixel-font text-[0.65rem] text-foreground">
                  Organization
                </h3>
              </div>
              <ul className="space-y-4">
                {ORGANIZATIONS.map((org) => (
                  <li key={org.role + org.period}>
                    <p className="text-lg leading-tight text-foreground">
                      {org.role}
                    </p>
                    <p className="text-base text-primary">{org.organization}</p>
                    <p className="text-sm text-muted-foreground">{org.period}</p>
                  </li>
                ))}
              </ul>
            </PixelCardContent>
          </PixelCard>
        </div>
      </div>
    </section>
  );
};
