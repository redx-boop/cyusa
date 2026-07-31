import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Skills from "../components/sections/Skills";
import Projects from "../components/sections/Projects";
import Experiments from "../components/sections/Experiments";
import Experience from "../components/sections/Experience";
import GitHubStats from "../components/sections/GitHubStats";
import Achievements from "../components/sections/Achievements";
import Certificates from "../components/sections/Certificates";
import Testimonials from "../components/sections/Testimonials";
import Services from "../components/sections/Services";
import BlogPreview from "../components/sections/BlogPreview";
import Contact from "../components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experiments />
      <Experience />
      <GitHubStats />
      <Achievements />
      <Certificates />
      <Testimonials />
      <Services />
      <BlogPreview />
      <Contact />
    </>
  );
}
