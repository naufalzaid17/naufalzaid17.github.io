import { Github, Linkedin, Mail, ArrowDown } from "lucide-react";
import { PERSONAL_INFO, SOCIAL_LINKS } from "@/constants";
import {
  PixelButton,
  PixelBadge,
  PixelAvatar,
  PixelAvatarImage,
  PixelAvatarFallback,
} from "@/components/ui";
import { formatUrl } from "@/utils";

const iconMap = { Github, Linkedin, Mail };

export const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <div className="mb-8">
            <div className="relative inline-block">
              <Image
                src={PERSONAL_INFO.profileImage}
                alt={`${PERSONAL_INFO.name} profile`}
                width={250}
                height={250}
                className="mx-auto rounded-full border-2 border-white shadow-xl"
              />
              <div className="absolute inset-0 rounded-full bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-2">
            {PERSONAL_INFO.name}
          </h1>

          <h2 className="pixel-font mb-4 text-sm text-primary sm:text-base">
            {PERSONAL_INFO.title}
          </h2>

          <p className="mb-2 text-xl text-muted-foreground">
            {PERSONAL_INFO.tagline}
          </p>

          <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-foreground md:mx-0">
            Building reliable web applications from database to interface — and
            exploring AI along the way.
          </p>

          <div className="flex flex-col items-center gap-4 sm:flex-row md:justify-start">
            <PixelButton asChild size="lg">
              <a href="#contact">Get in touch</a>
            </PixelButton>
            <PixelButton asChild variant="secondary" size="lg">
              <a href="#projects">View my work</a>
            </PixelButton>
          </div>

          <div className="mt-8 flex items-center justify-center gap-3 md:justify-start">
            {SOCIAL_LINKS.map((social) => {
              const Icon = iconMap[social.icon];
              return (
                <a
                  key={social.name}
                  href={formatUrl(social.url)}
                  target={social.icon === "Mail" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-11 w-11 items-center justify-center rounded-none border-2 border-foreground bg-card text-foreground transition-transform hover:-translate-y-0.5 dark:border-ring"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce text-primary"
      >
        <ArrowDown className="h-7 w-7" strokeWidth={2.5} />
      </a>
    </section>
  );
};
