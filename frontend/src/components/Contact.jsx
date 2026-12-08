import { motion } from 'framer-motion';
import { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { sendMessage } from '../services/api';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await sendMessage(form);
      setSuccess(true);
      setSuccessMessage('Message sent successfully!');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setError('Unable to send your message right now. Please try again or email me directly.');
      setForm({ name: '', email: '', subject: '', message: '' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6">
      <div className="max-w-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title text-center mb-4">Contact Me</h2>
          <p className="text-gray-400 text-center mb-8">Have a question or opportunity? Get in touch.</p>

          <a
            href="mailto:tanishqkumar3875@gmail.com"
            className="flex items-center justify-center gap-2 text-sm text-accent hover:text-accent-light mb-6 transition-colors"
          >
            <Mail size={16} /> tanishqkumar3875@gmail.com
          </a>

          {success && (
            <div className="mb-4 p-4 rounded-lg bg-green-500/20 text-green-400 text-sm text-center">
              {successMessage} I’ll get back to you soon.
            </div>
          )}
          {error && (
            <div className="mb-4 p-4 rounded-lg bg-red-500/20 text-red-400 text-sm text-center">{error}</div>
          )}

          {import.meta.env.VITE_STATIC_SITE === 'true' ? (
            <div className="glass rounded-2xl p-8 text-center">
              <p className="text-gray-400 mb-6">Have a project in mind or an opportunity to share? I would love to hear from you.</p>
              <a href="mailto:tanishqkumar3875@gmail.com" className="btn-primary"><Mail size={18} /> Let's talk</a>
            </div>
          ) : <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-4">
            <input
              type="text"
              placeholder="Name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="input-field"
            />
            <input
              type="email"
              placeholder="Email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="input-field"
            />
            <input
              type="text"
              placeholder="Subject"
              required
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="input-field"
            />
            <textarea
              placeholder="Message"
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="input-field resize-none"
            />
            <button type="submit" disabled={loading} className="btn-primary w-full">
              <Send size={18} />
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>}
        </motion.div>
      </div>
    </section>
  );
}
