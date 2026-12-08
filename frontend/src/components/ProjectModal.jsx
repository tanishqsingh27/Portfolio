import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Code2, ExternalLink, X } from "lucide-react";

const statusColors = {
  Completed: "bg-green-500/20 text-green-400",
  "In Progress": "bg-yellow-500/20 text-yellow-400",
  "Coming Soon": "bg-blue-500/20 text-blue-400",
};

export default function ProjectModal({ project, onClose }) {
  const dialog = useRef(null);
  useEffect(() => {
    const previousFocus = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.querySelector("button")?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;
      const elements = dialog.current?.querySelectorAll("button, a[href]");
      const first = elements?.[0];
      const last = elements?.[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      }
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus();
    };
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        exit={{ opacity: 0, scale: 0.97 }}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative bg-dark-card border border-dark-border rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
      >
        <button
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-white/10 transition-colors z-10"
        >
          <X size={20} />
        </button>

        {project.imageUrl && (
          <div className="aspect-video bg-dark overflow-hidden rounded-t-2xl">
            <img
              src={project.imageUrl}
              alt={`${project.title} application screenshot`}
              className="w-full h-full object-contain"
            />
          </div>
        )}

        <div className="p-8 pt-16">
          <div className="flex items-start justify-between gap-4 mb-4">
            <h2 id="project-dialog-title" className="text-2xl font-bold">
              {project.title}
            </h2>
            <span
              className={`text-xs px-3 py-1 rounded-full whitespace-nowrap ${statusColors[project.status] || ""}`}
            >
              {project.status}
            </span>
          </div>

          <p className="text-gray-300 mb-6 leading-relaxed">
            {project.detailedDescription || project.description}
          </p>

          <div className="mb-6">
            <h3 className="text-sm font-semibold text-accent mb-3">
              Technologies
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies?.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-sm rounded-lg bg-white/5 border border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {project.features?.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-accent mb-3">
                Features
              </h3>
              <ul className="space-y-2">
                {project.features.map((feature, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-gray-300 text-sm"
                  >
                    <span className="text-accent mt-1">•</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-sm py-2"
              >
                <Code2 size={16} /> GitHub
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm py-2"
              >
                <ExternalLink size={16} /> Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
