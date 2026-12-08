import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDown,
  Download,
  Code2,
  Globe,
  Mail,
  Contact,
} from "lucide-react";
const icons = { GitHub: Code2, LinkedIn: Contact, Email: Mail };
export default function Hero({ socialLinks, onDownloadResume }) {
  return (
    <section id="hero" className="portfolio-hero">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-inner">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow">
            <span className="status-dot" /> FULL-STACK DEVELOPER · CS STUDENT
          </p>
          <h1>
            Tanishq Kumar
            <span className="hero-statement">
              Ideas into code.
              <br />
              <em>Code into impact.</em>
            </span>
          </h1>
          <p className="hero-copy">
            I build thoughtful web experiences, dependable backends, and
            AI-powered tools. Fourth-year Computer Science student at NIE,
            Mysore.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <a href="#projects" className="btn-primary">
              Explore my work <ArrowUpRight size={18} />
            </a>
            <button onClick={onDownloadResume} className="btn-secondary">
              <Download size={17} /> Résumé
            </button>
          </div>
          <div className="hero-socials">
            {socialLinks
              ?.filter((link) => link.platform !== "Email")
              .map((link) => {
                const Icon = icons[link.platform] || Globe;
                return (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon size={16} />
                    {link.platform}
                    <ArrowUpRight size={13} />
                  </a>
                );
              })}
          </div>
        </motion.div>
        <motion.div
          className="portrait-composition"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <div className="portrait-frame">
            <img src="/assets/tanishq-kumar.png" alt="Tanishq Kumar" />
            <div className="portrait-caption">
              <span>THE PERSON BEHIND THE CODE</span>
              <strong>
                Curious by nature.
                <br />
                Builder by choice.
              </strong>
            </div>
          </div>
          <div className="portrait-note">
            <span className="status-dot" /> React / Spring Boot / MongoDB
          </div>
        </motion.div>
      </div>
      <div className="hero-bottom">
        <span>BACKEND LOGIC. FRONTEND CRAFT.</span>
        <a href="#projects">
          Discover selected work <ArrowDown size={16} />
        </a>
        <span>MYSORE, INDIA</span>
      </div>
    </section>
  );
}
