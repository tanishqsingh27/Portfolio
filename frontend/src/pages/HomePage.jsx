import { useState } from "react";
import { MotionConfig } from "framer-motion";
import Certifications from "../components/Certifications";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Achievements from "../components/Achievements";
import Education from "../components/Education";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import {
  about,
  achievements,
  education,
  projects,
  resume,
  skills,
  socialLinks,
} from "../data/portfolio";

export default function HomePage() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("portfolio-theme") === "light"
        ? "light"
        : "dark";
    } catch {
      return "dark";
    }
  });
  const toggleTheme = () =>
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch {
        /* Storage may be disabled. */
      }
      return next;
    });
  const about = about;
  const skills = skills;
  const projects = projects;
  const achievements = achievements;
  const education = education;
  const socialLinks = socialLinks;
  const resume = resume;

  const handleDownloadResume = () => {
    if (resume?.fileUrl) {
      window.open(resume.fileUrl, "_blank");
    } else {
      document
        .getElementById("contact")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio-shell" data-theme={theme}>
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <main>
          <Hero
            about={about}
            socialLinks={socialLinks}
            onDownloadResume={handleDownloadResume}
          />
          <Projects projects={projects} />
          <About about={about} />
          <Skills skills={skills} />
          <Achievements achievements={achievements} />
          <Education educationList={education} />
          <Certifications />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
