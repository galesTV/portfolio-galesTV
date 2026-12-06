import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { Trajectory } from "@/components/Trajectory";
import { Certifications } from "@/components/Certifications";
import { TechStack } from "@/components/TechStack";
import { Footer } from "@/components/Footer";
import { Contact } from "@/components/Contact";
import { OutsideCode } from "@/components/OutsideCode";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Gael Guzman — Desenvolvedor backend",
  description:
    "Desenvolvedor backend e estudante de Desenvolvimento de Software Multiplataforma. Projetos autorais, engenharia de software e trajetória profissional.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="min-h-screen overflow-x-hidden bg-background text-text-primary">
        <Hero />
        <About />
        <ProjectsGrid />
        <Trajectory />
        <Certifications />
        <TechStack />
        <OutsideCode />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
