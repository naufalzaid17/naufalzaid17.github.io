import type { Metadata } from "next";
import { Press_Start_2P, VT323 } from "next/font/google";
import "./globals.css";
import { ThemeSwitcher } from "@/components/ui/ThemeSwitcher";

const pixelHeading = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pixel",
  display: "swap",
});

const pixelBody = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-retro",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Muhammad Naufal Zaidan — Fullstack Developer & AI/ML Enthusiast",
  description:
    "Portfolio of Muhammad Naufal Zaidan, a Fullstack Developer and AI/ML Enthusiast building web applications with React, Next.js, Laravel and Python.",
  keywords: [
    "Muhammad Naufal Zaidan",
    "Fullstack Developer",
    "Software Engineer",
    "Next.js",
    "React",
    "Laravel",
    "AI/ML",
    "Portfolio",
  ],
  authors: [{ name: "Muhammad Naufal Zaidan" }],
};

// Set the theme before first paint to avoid a flash of the wrong theme.
const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${pixelHeading.variable} ${pixelBody.variable} antialiased`}
      >
        {children}
        <ThemeSwitcher />
      </body>
    </html>
  );
}
