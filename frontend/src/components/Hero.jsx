import { motion } from 'framer-motion';
import { ArrowDown, Contact, Download, Mail, Code2, Globe } from 'lucide-react';

const iconMap = {
  GitHub: Code2,
  LinkedIn: Contact,
  LeetCode: Code2,
  GeeksforGeeks: Globe,
  Email: Mail,
};

export default function Hero({ about, socialLinks, onDownloadResume }) {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative pt-16">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-violet/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <img
            src="/assets/tanishq-kumar.png"
            alt="Tanishq Kumar"
            className="w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover object-top mx-auto mb-7 ring-4 ring-accent/30 shadow-2xl shadow-accent/20"
          />
          <p className="text-accent font-medium mb-4">Welcome to my portfolio</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
            {about?.heroTitle || "Hi, I'm Tanishq Kumar"}
          </h1>
          <h2 className="text-xl sm:text-2xl text-gray-300 mb-6">
            {about?.heroSubtitle || 'Computer Science Engineering Student & Full-Stack Developer'}
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-8 text-lg">
            {about?.heroDescription ||
              'I build practical full-stack applications, backend systems and software solutions using modern technologies.'}
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <a href="#projects" className="btn-primary">
              View Projects
            </a>
            <button onClick={onDownloadResume} className="btn-secondary">
              <Download size={18} />
              Download Resume
            </button>
            <a href="#contact" className="btn-secondary">
              <Mail size={18} />
              Contact Me
            </a>
          </div>

          <div className="flex justify-center gap-4">
            {socialLinks
              ?.filter((link) => link.platform !== 'Email')
              .map((link) => {
                const Icon = iconMap[link.platform] || Globe;
                return (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg glass hover:bg-white/10 transition-colors"
                    aria-label={link.platform}
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
          </div>
        </motion.div>

        <motion.a
          href="#about"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500 hover:text-white transition-colors"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ArrowDown size={24} />
        </motion.a>
      </div>
    </section>
  );
}
