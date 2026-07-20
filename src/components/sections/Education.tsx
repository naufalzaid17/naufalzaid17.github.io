import { GraduationCap, Award, Users } from "lucide-react";
import { CERTIFICATIONS, EDUCATION, ORGANIZATIONS } from "@/constants";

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
          <div className="border-4 border-foreground bg-card p-5 shadow-[6px_6px_0_0_var(--primary)] dark:border-ring">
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
          </div>

          {/* Certifications */}
          <div className="border-4 border-foreground bg-card p-5 shadow-[6px_6px_0_0_var(--accent)] dark:border-ring">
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
          </div>

          {/* Organizations */}
          <div className="border-4 border-foreground bg-card p-5 shadow-[6px_6px_0_0_var(--secondary)] dark:border-ring">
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
          </div>
        </div>
      </div>
    </section>
  );
};
