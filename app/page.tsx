import HomePage from "./home/page";
import ServicePage from "./services/page";
import AboutPage from "./about/page";
import SkillsPage from "./skills/page";
import ProjectsPage from "./projects/page";
import ContactPage from "./contact/page";

export default function Home() {
  return (
    <>
      <section id="home">
        <HomePage />
      </section>
      <section id="about">
        <AboutPage />
      </section>
      <section id="services">
        <ServicePage />
      </section>
      <section id="skills">
        <SkillsPage />
      </section>
      <section id="projects">
        <ProjectsPage />
      </section>
      <section id="contact">
        <ContactPage />
      </section>
    </>
  );
}
