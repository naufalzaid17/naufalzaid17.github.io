import { Github, Linkedin, Mail } from "lucide-react";
import { PERSONAL_INFO, SOCIAL_LINKS } from "@/constants";
import { formatUrl } from "@/utils";

const iconMap = { Github, Linkedin, Mail };

export const Footer = () => {
  return (
    <footer className="border-t-4 border-foreground bg-muted px-4 py-8 dark:border-ring">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center">
        <div className="flex gap-4">
          {SOCIAL_LINKS.map((social) => {
            const Icon = iconMap[social.icon];
            return (
              <a
                key={social.name}
                href={formatUrl(social.url)}
                target={social.icon === "Mail" ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={social.name}
                className="flex h-10 w-10 items-center justify-center rounded-none border-2 border-foreground bg-background text-foreground transition-transform hover:-translate-y-0.5 dark:border-ring"
              >
                <Icon className="h-5 w-5" />
              </a>
            );
          })}
        </div>
        <p className="pixel-font text-[0.6rem] leading-relaxed text-muted-foreground">
          © {new Date().getFullYear()} {PERSONAL_INFO.name}. Built with Next.js &
          Pixelact UI.
        </p>
      </div>
    </footer>
  );
};
