import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import GithubSection from "@/components/github/GithubSection";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import HireCTA from "@/components/HireCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <Services />
      <GithubSection />
      <About />
      <Experience />
      <Skills />
      <HireCTA />
    </>
  );
}
