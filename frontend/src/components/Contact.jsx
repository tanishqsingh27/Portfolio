import { motion } from "framer-motion";
import { Mail } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6">
      <div className="max-w-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title text-center mb-4">Contact Me</h2>
          <p className="text-gray-400 text-center mb-8">
            Have a question or opportunity? Get in touch.
          </p>

          <a
            href="mailto:tanishqkumar3875@gmail.com"
            className="flex items-center justify-center gap-2 text-sm text-accent hover:text-accent-light mb-6 transition-colors"
          >
            <Mail size={16} /> tanishqkumar3875@gmail.com
          </a>

          <div className="glass rounded-2xl p-8 text-center">
            <p className="text-gray-400 mb-6">
              Have a project in mind or an opportunity to share? I would love to
              hear from you.
            </p>
            <a href="mailto:tanishqkumar3875@gmail.com" className="btn-primary">
              <Mail size={18} /> Let's talk
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
