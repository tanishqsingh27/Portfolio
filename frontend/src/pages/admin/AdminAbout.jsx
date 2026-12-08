import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import { getAbout, updateAbout } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { getApiErrorMessage } from '../../utils/helpers';

const EMPTY_FORM = {
  content: '',
  heroTitle: '',
  heroSubtitle: '',
  heroDescription: '',
};

export default function AdminAbout() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { showToast } = useToast();

  const fetchAbout = async () => {
    try {
      const { data } = await getAbout();
      setForm({
        content: data?.content || '',
        heroTitle: data?.heroTitle || '',
        heroSubtitle: data?.heroSubtitle || '',
        heroDescription: data?.heroDescription || '',
      });
    } catch (err) {
      if (err.response?.status !== 404) {
        showToast(getApiErrorMessage(err), 'error');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAbout();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      await updateAbout(form);
      showToast('About section updated successfully');
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout title="About Me">
        <LoadingSpinner message="Loading about section..." />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="About Me">
      <form onSubmit={handleSubmit} className="max-w-4xl space-y-6">
        <div className="admin-card space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Hero Title</label>
            <input
              required
              value={form.heroTitle}
              onChange={(e) => setForm({ ...form, heroTitle: e.target.value })}
              className="admin-input"
              placeholder="Hey, I’m Tanishq"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Hero Subtitle</label>
            <input
              required
              value={form.heroSubtitle}
              onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })}
              className="admin-input"
              placeholder="Full-Stack Developer"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Hero Description</label>
            <textarea
              required
              rows={3}
              value={form.heroDescription}
              onChange={(e) => setForm({ ...form, heroDescription: e.target.value })}
              className="admin-input resize-none"
              placeholder="I build modern, responsive web apps and products..."
            />
          </div>
        </div>

        <div className="admin-card">
          <div className="mb-3">
            <label className="block text-sm font-medium text-gray-700 mb-1">About Me Content</label>
            <p className="text-xs text-gray-500">Use blank lines between paragraphs to format the section nicely.</p>
          </div>
          <textarea
            required
            rows={10}
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            className="admin-input resize-none"
            placeholder="I’m a developer focused on building thoughtful digital experiences..."
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-lg text-sm font-medium disabled:opacity-50"
          >
            <Save size={18} />
            {saving ? 'Saving...' : 'Save About Section'}
          </button>
        </div>
      </form>
    </AdminLayout>
  );
}
