import { motion } from 'framer-motion';

export default function About({ about }) {
  const paragraphs = about?.content?.split('\n\n') || [];

  return (
    <section id="about" className="py-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title">About Me</h2>
          <div className="glass rounded-2xl p-8 space-y-4">
            {paragraphs.length > 0 ? (
              paragraphs.map((para, i) => (
                <p key={i} className="text-gray-300 leading-relaxed">
                  {para}
                </p>
              ))
            ) : (
              <p className="text-gray-400">About content not available.</p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
