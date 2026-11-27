import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import GithubSection from "@/components/github/GithubSection";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import HireCTA from "@/components/HireCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Projects />
      <GithubSection />
      <About />
      <Experience />
      <Skills />
      <HireCTA />
    </>
  );
}
