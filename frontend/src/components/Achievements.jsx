import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';

export default function Achievements({ achievements }) {
  if (!achievements?.length) {
    return (
      <section id="achievements" className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto text-center text-gray-400">No achievements added.</div>
      </section>
    );
  }

  return (
    <section id="achievements" className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title text-center mb-12">Achievements</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement) => (
              <div key={achievement.id} className="glass rounded-xl p-6 text-center">
                <Trophy className="w-8 h-8 text-accent mx-auto mb-4" />
                <h3 className="text-3xl font-bold text-accent mb-2">{achievement.title}</h3>
                <p className="text-gray-400">{achievement.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
