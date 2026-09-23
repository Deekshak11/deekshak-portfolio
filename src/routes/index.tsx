import { createFileRoute } from "@tanstack/react-router";
import { Ambient } from "@/components/portfolio/Ambient";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { Featured } from "@/components/portfolio/Featured";
import { Timeline } from "@/components/portfolio/Timeline";
import { About } from "@/components/portfolio/About";
import { Tools } from "@/components/portfolio/Tools";
import { Certifications } from "@/components/portfolio/Certifications";
import { Process } from "@/components/portfolio/Process";
import { WhyMe } from "@/components/portfolio/WhyMe";
import { Contact } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/")({
  component: Index,
});

/**
 * Employer-hire order (research pattern):
 * Hero → Proof → Work → About → Stack → Certs → Process → Why → Contact
 * Projects before long about; credentials after evidence, not instead of it.
 */
function Index() {
  return (
    <main className="relative min-h-screen overflow-x-clip text-foreground">
      <Ambient />
      <Nav />
      <Hero />
      <Featured />
      <Timeline />
      <About />
      <Tools />
      <Certifications />
      <Process />
      <WhyMe />
      <Contact />
    </main>
  );
}
