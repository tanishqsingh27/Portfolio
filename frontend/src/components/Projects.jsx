import { motion } from 'framer-motion';
import { Code2, ExternalLink, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import ProjectModal from './ProjectModal';

const statusColors = {
  Completed: 'bg-green-500/20 text-green-400',
  'In Progress': 'bg-yellow-500/20 text-yellow-400',
  'Coming Soon': 'bg-blue-500/20 text-blue-400',
};

function ProjectCard({ project, onViewDetails }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-xl overflow-hidden group hover:border-accent/30 transition-all"
    >
      <div className="aspect-video bg-dark-card overflow-hidden">
        {project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-accent/25 via-dark-card to-accent-violet/20 text-gray-300">
            <Code2 size={34} className="text-accent" />
            <span className="text-sm font-medium">{project.title}</span>
          </div>
        )}
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-lg font-semibold">{project.title}</h3>
          <span className={`text-xs px-2 py-1 rounded-full whitespace-nowrap ${statusColors[project.status] || 'bg-gray-500/20 text-gray-400'}`}>
            {project.status}
          </span>
        </div>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies?.slice(0, 4).map((tech) => (
            <span key={tech} className="text-xs px-2 py-1 rounded bg-white/5 text-gray-400">
              {tech}
            </span>
          ))}
          {project.technologies?.length > 4 && (
            <span className="text-xs px-2 py-1 text-gray-500">+{project.technologies.length - 4}</span>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors"
            >
              <Code2 size={16} /> GitHub
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors"
            >
              <ExternalLink size={16} /> Live Demo
            </a>
          )}
          <button
            onClick={() => onViewDetails(project)}
            className="inline-flex items-center gap-1 text-sm text-accent hover:text-accent-light transition-colors ml-auto"
          >
            View Details
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects({ projects }) {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const allTechnologies = useMemo(() => {
    const techSet = new Set();
    projects.forEach((p) => p.technologies?.forEach((t) => techSet.add(t)));
    return ['All', ...Array.from(techSet).sort()];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        !search ||
        project.title.toLowerCase().includes(search.toLowerCase()) ||
        project.description.toLowerCase().includes(search.toLowerCase()) ||
        project.technologies?.some((t) => t.toLowerCase().includes(search.toLowerCase()));

      const matchesFilter =
        activeFilter === 'All' || project.technologies?.includes(activeFilter);

      return matchesSearch && matchesFilter;
    });
  }, [projects, search, activeFilter]);

  const featuredProjects = filteredProjects.filter((p) => p.featured);

  if (projects.length === 0) {
    return (
      <section id="projects" className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto text-center text-gray-400">No projects found.</div>
      </section>
    );
  }

  return (
    <section id="projects" className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="section-title text-center mb-4">Projects</h2>
        <p className="text-gray-400 text-center mb-8">Explore my work and side projects</p>

        <div className="relative mb-6 max-w-md mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input
            type="text"
            placeholder="Search Projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-11"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {allTechnologies.map((tech) => (
            <button
              key={tech}
              onClick={() => setActiveFilter(tech)}
              className={`px-4 py-2 rounded-full text-sm transition-all ${
                activeFilter === tech
                  ? 'bg-accent text-white'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10'
              }`}
            >
              {tech}
            </button>
          ))}
        </div>

        {featuredProjects.length > 0 && (
          <div className="mb-12">
            <h3 className="text-xl font-semibold mb-6 text-accent">Featured Projects</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} onViewDetails={setSelectedProject} />
              ))}
            </div>
          </div>
        )}

        <div>
          <h3 className="text-xl font-semibold mb-6">All Projects</h3>
          {filteredProjects.length === 0 ? (
            <p className="text-center text-gray-400 py-8">No projects found.</p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} onViewDetails={setSelectedProject} />
              ))}
            </div>
          )}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}
