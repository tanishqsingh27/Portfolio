import { useEffect, useState } from "react";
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
import LoadingSpinner from "../components/LoadingSpinner";
import {
  getAbout,
  getAchievements,
  getEducation,
  getProjects,
  getResume,
  getSkills,
  getSocialLinks,
} from "../services/api";
import {
  mergeLatestProjects,
  mergeLatestAchievements,
  fallbackAbout,
  fallbackAchievements,
  fallbackEducation,
  fallbackProjects,
  fallbackResume,
  fallbackSkills,
  fallbackSocialLinks,
} from "../data/portfolioFallback";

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
  const [loading, setLoading] = useState(true);
  const [about, setAbout] = useState(null);
  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [education, setEducation] = useState([]);
  const [socialLinks, setSocialLinks] = useState([]);
  const [resume, setResume] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      if (import.meta.env.VITE_STATIC_SITE === "true") {
        setAbout(fallbackAbout);
        setSkills(fallbackSkills);
        setProjects(fallbackProjects);
        setAchievements(fallbackAchievements);
        setEducation(fallbackEducation);
        setSocialLinks(fallbackSocialLinks);
        setResume(fallbackResume);
        setLoading(false);
        return;
      }
      const requests = [
        getAbout(),
        getSkills(),
        getProjects(),
        getAchievements(),
        getEducation(),
        getSocialLinks(),
        getResume(),
      ];
      const results = await Promise.allSettled(requests);
      const valueAt = (index, fallback) =>
        results[index].status === "fulfilled" && results[index].value.data
          ? results[index].value.data
          : fallback;

      setAbout({ ...valueAt(0, fallbackAbout), ...fallbackAbout });
      const savedSkills = valueAt(1, fallbackSkills);
      setSkills([
        ...new Map(
          [
            ...savedSkills,
            ...fallbackSkills.filter(
              (skill) =>
                !savedSkills.some((saved) => saved.name === skill.name),
            ),
          ].map((skill) => [skill.name, skill]),
        ).values(),
      ]);
      setProjects(mergeLatestProjects(valueAt(2, fallbackProjects)));
      setAchievements(
        mergeLatestAchievements(valueAt(3, fallbackAchievements)),
      );
      setEducation(fallbackEducation);
      setSocialLinks(valueAt(5, fallbackSocialLinks));
      setResume(valueAt(6, fallbackResume));
      setLoading(false);
    };

    fetchData();
  }, []);

  const handleDownloadResume = () => {
    if (resume?.fileUrl) {
      window.open(resume.fileUrl, "_blank");
    } else {
      document
        .getElementById("contact")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner message="Loading portfolio..." />
      </div>
    );
  }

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
