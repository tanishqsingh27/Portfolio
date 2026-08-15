import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

export default function Education({ educationList }) {
  if (!educationList?.length) {
    return null;
  }

  return (
    <section id="education" className="py-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title text-center mb-12">Education</h2>
          <div className="space-y-6">
            {educationList.map((edu) => (
              <div key={edu.id} className="glass rounded-xl p-6 flex gap-4">
                <div className="p-3 rounded-lg bg-accent/20 h-fit">
                  <GraduationCap className="text-accent" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{edu.institution}</h3>
                  <p className="text-accent text-sm mb-1">{edu.degree}</p>
                  <p className="text-gray-400 text-sm">{edu.status}</p>
                  {edu.description && <p className="text-gray-400 mt-2 text-sm">{edu.description}</p>}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
