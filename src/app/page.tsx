import {
  Navigation,
  Footer,
  Hero,
  About,
  Experience,
  Skills,
  Projects,
  Education,
  Contact,
} from "@/components";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
