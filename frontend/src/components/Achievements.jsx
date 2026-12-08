import { motion } from "framer-motion";
import { Trophy, ShieldCheck } from "lucide-react";

export default function Achievements({ achievements }) {
  if (!achievements?.length) {
    return (
      <section id="achievements" className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          No achievements added.
        </div>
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
              <div
                key={achievement.id}
                className="glass rounded-xl p-7 achievement-card"
              >
                {achievement.id === "owasp-core" ||
                /owasp/i.test(achievement.description || "") ? (
                  <ShieldCheck className="w-8 h-8 text-accent mb-6" />
                ) : (
                  <Trophy className="w-8 h-8 text-accent mb-6" />
                )}
                <p className="eyebrow">{achievement.category || "Milestone"}</p>
                <h3 className="text-2xl font-semibold text-white mb-3">
                  {achievement.title}
                </h3>
                <p className="text-gray-400 leading-relaxed text-sm">
                  {achievement.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
