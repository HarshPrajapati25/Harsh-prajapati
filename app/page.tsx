import HomePage from "./home/page";
import ServicePage from "./services/page";
import AboutPage from "./about/page";
import SkillsPage from "./skills/page";
import ProjectsPage from "./projects/page";
import ContactPage from "./contact/page";

export default function Home() {
  return (
    <>
      <HomePage />
      <AboutPage />
      <ServicePage />
      <SkillsPage />
      <ProjectsPage />
      <ContactPage />
    </>
  );
}
