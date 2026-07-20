import { Github, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { PERSONAL_INFO, SOCIAL_LINKS } from "@/constants";
import { PixelButton, PixelCard, PixelCardContent } from "@/components/ui";
import { formatUrl } from "@/utils";

const iconMap = { Github, Linkedin, Mail };

export const Contact = () => {
  return (
    <section id="contact" className="bg-muted px-4 py-20">
      <div className="mx-auto max-w-3xl text-center">
        <span className="pixel-font text-xs text-primary">// 06</span>
        <h2 className="pixel-font mt-2 text-xl text-foreground sm:text-2xl">
          Let&apos;s Work Together
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-foreground">
          I&apos;m open to new opportunities and interesting projects. Feel free
          to reach out — I&apos;ll get back to you as soon as I can.
        </p>

        <PixelCard font="normal" className="mt-10">
          <PixelCardContent className="p-8">
            <div className="mb-6 flex flex-col items-center gap-3 text-lg text-foreground">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-primary"
              >
                <Mail className="h-5 w-5 text-primary" />
                {PERSONAL_INFO.email}
              </a>
              <a
                href={`tel:${PERSONAL_INFO.phone.replace(/[^+\d]/g, "")}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-primary"
              >
                <Phone className="h-5 w-5 text-primary" />
                {PERSONAL_INFO.phone}
              </a>
              <span className="inline-flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-5 w-5 text-primary" />
                {PERSONAL_INFO.location}
              </span>
            </div>

            <PixelButton asChild size="lg">
              <a href={`mailto:${PERSONAL_INFO.email}`}>Send me an email</a>
            </PixelButton>

            <div className="mt-8 flex justify-center gap-4">
              {SOCIAL_LINKS.map((social) => {
                const Icon = iconMap[social.icon];
                return (
                  <a
                    key={social.name}
                    href={formatUrl(social.url)}
                    target={social.icon === "Mail" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-11 w-11 items-center justify-center rounded-none border-2 border-foreground bg-background text-foreground transition-transform hover:-translate-y-0.5 dark:border-ring"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </PixelCardContent>
        </PixelCard>
      </div>
    </section>
  );
};
