import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  Search,
  Check,
  Sparkles,
  Ticket,
  ShoppingBag,
} from "lucide-react";
import { useMemo, useState } from "react";
import ProjectModal from "./ProjectModal";
function ProjectVisual({ project, onViewDetails }) {
  if (project.imageUrl) {
    return (
      <button
        className="project-screenshot"
        onClick={() => onViewDetails(project)}
        aria-label={`View ${project.title} screenshots and details`}
      >
        <span className="browser-frame">
          <span className="browser-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>{project.title} / preview</span>
          <ArrowUpRight size={14} />
        </span>
        <span className="screenshot-stage">
          <img
            src={project.imageUrl}
            alt={`${project.title} application screenshot`}
            loading="lazy"
            decoding="async"
          />
        </span>
        <span className="screenshot-caption">
          A closer look at {project.title}
          <span>
            Explore <ArrowUpRight size={14} />
          </span>
        </span>
      </button>
    );
  }

  const cinema = project.title === "CineNext";
  const food = project.title === "CraveGo";
  const ai = project.title === "AIMate";
  const Icon = cinema ? Ticket : food ? ShoppingBag : ai ? Sparkles : Code2;
  return (
    <div
      className={`project-visual ${cinema ? "cinema" : food ? "food" : "ai"}`}
    >
      {project.imageUrl ? (
        <img
          src={project.imageUrl}
          alt={project.title}
          className="w-full h-full object-cover"
        />
      ) : (
        <>
          <div className="visual-top">
            <span>
              {project.title.toUpperCase()} /{" "}
              {cinema
                ? "CINEMA"
                : food
                  ? "DELIVERY"
                  : ai
                    ? "WORKSPACE"
                    : "ENGINEERING"}
            </span>
            <span>+ + +</span>
          </div>
          <div className="product-concept" aria-hidden="true">
            <Icon size={28} />
            <h4>
              {cinema
                ? "Your next"
                : food
                  ? "Good food."
                  : ai
                    ? "A little AI."
                    : "Build. Test."}
              <br />
              <i>
                {cinema
                  ? "great story."
                  : food
                    ? "Great mood."
                    : ai
                      ? "A lot more done."
                      : "Ship. Repeat."}
              </i>
            </h4>
            {cinema ? (
              <>
                <div className="cinema-screen" />
                <div className="seat-grid">
                  {Array.from({ length: 32 }, (_, i) => (
                    <span
                      key={i}
                      className={[10, 11, 12, 13].includes(i) ? "selected" : ""}
                    />
                  ))}
                </div>
              </>
            ) : food ? (
              <div className="food-orbit">
                <span>Fresh picks</span>
                <strong>
                  Made to
                  <br />
                  crave.
                </strong>
                <span>Delivered with care</span>
              </div>
            ) : (
              <div className="ai-tasks">
                {(ai
                  ? [
                      "Plan your next big idea",
                      "Keep expenses in check",
                      "Make room for deep work",
                    ]
                  : [
                      "Containerize the application",
                      "Automate the build",
                      "Deliver with confidence",
                    ]
                ).map((text) => (
                  <div key={text}>
                    <span>
                      <Check size={12} />
                    </span>
                    {text}
                  </div>
                ))}
              </div>
            )}
            <div className="visual-footer">
              {cinema
                ? "PICK YOUR SEAT"
                : food
                  ? "BROWSE / ORDER / ENJOY"
                  : ai
                    ? "YOUR DAY, SIMPLIFIED"
                    : "FROM COMMIT TO DEPLOY"}
              <ArrowUpRight size={16} />
            </div>
          </div>
          <span className="concept-label">PROJECT CONCEPT</span>
        </>
      )}
    </div>
  );
}
export default function Projects({ projects }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const technologies = useMemo(
    () => ["All", ...new Set(projects.flatMap((p) => p.technologies || []))],
    [projects],
  );
  const filtered = projects.filter(
    (p) =>
      (filter === "All" || p.technologies?.includes(filter)) &&
      [p.title, p.description, ...(p.technologies || [])]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  return (
    <section id="projects" className="projects-section">
      <div className="max-w-6xl mx-auto">
        <div className="projects-heading">
          <div>
            <p className="eyebrow">01 / SELECTED WORK</p>
            <h2>
              Built with purpose.
              <br />
              <span>Made to be used.</span>
            </h2>
          </div>
          <p>
            A closer look at the products I build —<br />
            from secure transactions to smarter workflows.
          </p>
        </div>
        <div className="project-toolbar">
          <div
            className="filter-list"
            role="group"
            aria-label="Filter projects by technology"
          >
            {technologies.map((tech) => (
              <button
                key={tech}
                aria-pressed={filter === tech}
                className={filter === tech ? "active" : ""}
                onClick={() => setFilter(tech)}
              >
                {tech}
              </button>
            ))}
          </div>
          <label className="project-search">
            <Search size={16} />
            <input
              aria-label="Search projects"
              placeholder="Find a project"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
        </div>
        <div className="project-list">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45 }}
                className="project-feature"
              >
                <ProjectVisual project={project} onViewDetails={setSelected} />
                <div className="project-story">
                  <div className="project-meta">
                    <span>
                      0{index + 1} / {project.category || "ENGINEERING PROJECT"}
                    </span>
                    <span className="project-status">
                      {project.liveUrl ? "LIVE" : project.status || "PROJECT"}
                    </span>
                  </div>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <ul className="project-highlights">
                    {project.features?.slice(0, 3).map((feature) => (
                      <li key={feature}>
                        <Check size={15} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="tech-tags">
                    {project.technologies?.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <div className="project-actions">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                      >
                        Try {project.title} <ExternalLink size={16} />
                      </a>
                    )}
                    <button
                      onClick={() => setSelected(project)}
                      className="project-detail"
                    >
                      Explore project <ArrowUpRight size={18} />
                    </button>
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-detail"
                        aria-label={`${project.title} GitHub repository`}
                      >
                        <Code2 size={18} /> GitHub
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
        {!filtered.length && (
          <div className="project-empty">
            <p>No projects match your search.</p>
            <button
              className="btn-secondary mt-4"
              onClick={() => {
                setSearch("");
                setFilter("All");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
      <AnimatePresence>
        {selected && (
          <ProjectModal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
