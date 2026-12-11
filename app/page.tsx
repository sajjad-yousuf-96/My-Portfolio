import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Process } from "@/components/Process";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { TechStack } from "@/components/TechStack";
import { Why } from "@/components/Why";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <About />
      <Services />
      <Projects />
      <TechStack />
      <Process />
      <Why />
      <Contact />
    </main>
  );
}
