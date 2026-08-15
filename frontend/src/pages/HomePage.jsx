import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Achievements from '../components/Achievements';
import Education from '../components/Education';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import LoadingSpinner from '../components/LoadingSpinner';
import {
  getAbout,
  getAchievements,
  getEducation,
  getProjects,
  getResume,
  getSkills,
  getSocialLinks,
} from '../services/api';
import {
  fallbackAbout,
  fallbackAchievements,
  fallbackEducation,
  fallbackProjects,
  fallbackResume,
  fallbackSkills,
  fallbackSocialLinks,
} from '../data/portfolioFallback';

export default function HomePage() {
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
      const requests = [
        getAbout(), getSkills(), getProjects(), getAchievements(), getEducation(), getSocialLinks(), getResume(),
      ];
      const results = await Promise.allSettled(requests);
      const valueAt = (index, fallback) =>
        results[index].status === 'fulfilled' && results[index].value.data ? results[index].value.data : fallback;

      setAbout(valueAt(0, fallbackAbout));
      setSkills(valueAt(1, fallbackSkills));
      setProjects(valueAt(2, fallbackProjects));
      setAchievements(valueAt(3, fallbackAchievements));
      setEducation(valueAt(4, fallbackEducation));
      setSocialLinks(valueAt(5, fallbackSocialLinks));
      setResume(valueAt(6, fallbackResume));
      setLoading(false);
    };

    fetchData();
  }, []);

  const handleDownloadResume = () => {
    if (resume?.fileUrl) {
      window.open(resume.fileUrl, '_blank');
    } else {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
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
    <>
      <Navbar />
      <main>
        <Hero about={about} socialLinks={socialLinks} onDownloadResume={handleDownloadResume} />
        <About about={about} />
        <Skills skills={skills} />
        <Projects projects={projects} />
        <Achievements achievements={achievements} />
        <Education educationList={education} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
