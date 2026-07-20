import Image from "next/image";
import { Github, Linkedin, Mail, ArrowDown } from "lucide-react";
import { PERSONAL_INFO, SOCIAL_LINKS } from "@/constants";
import { PixelButton } from "@/components/ui";
import { formatUrl } from "@/utils";

const iconMap = { Github, Linkedin, Mail };

export const Hero = () => {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-background px-4 pt-24 pb-16"
    >
      {/* Retro grid backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(var(--primary) 2px, transparent 2px), linear-gradient(90deg, var(--primary) 2px, transparent 2px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[auto_1fr]">
        {/* Pixel-framed avatar */}
        <div className="mx-auto md:mx-0">
          <div className="relative w-44 border-4 border-foreground bg-card p-2 shadow-[8px_8px_0_0_var(--primary)] md:w-56 dark:border-ring">
            <Image
              src={PERSONAL_INFO.profileImage}
              alt={PERSONAL_INFO.name}
              width={320}
              height={320}
              priority
              className="h-auto w-full"
            />
          </div>
        </div>

        <div className="text-center md:text-left">
          <p className="pixel-font mb-4 inline-block border-2 border-foreground bg-secondary px-3 py-2 text-[0.6rem] text-secondary-foreground dark:border-ring">
            {"> "}Hello world, I&apos;m
          </p>

          <h1 className="pixel-font mb-4 text-2xl leading-tight text-foreground sm:text-3xl md:text-4xl">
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
