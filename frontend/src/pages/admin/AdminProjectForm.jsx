import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Plus, X, Upload } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import {
  createProject,
  getProject,
  updateProject,
  uploadProjectImage,
} from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { getApiErrorMessage } from '../../utils/helpers';

const STATUS_OPTIONS = ['Completed', 'In Progress', 'Coming Soon'];
const SUGGESTED_TECH = ['React', 'Spring Boot', 'MongoDB', 'Docker', 'Jenkins', 'Node.js', 'AWS', 'AI', 'Java', 'Python', 'JavaScript'];

const emptyForm = {
  title: '',
  description: '',
  detailedDescription: '',
  imageUrl: '',
  technologies: [],
  features: [],
  githubUrl: '',
  liveUrl: '',
  status: 'Completed',
  featured: false,
  displayOrder: 1,
};

export default function AdminProjectForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [form, setForm] = useState(emptyForm);
  const [techInput, setTechInput] = useState('');
  const [featureInput, setFeatureInput] = useState('');
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [urlErrors, setUrlErrors] = useState({ githubUrl: '', liveUrl: '' });

  useEffect(() => {
    if (isEdit) {
      getProject(id)
        .then(({ data }) => setForm({
          title: data.title || '',
          description: data.description || '',
          detailedDescription: data.detailedDescription || '',
          imageUrl: data.imageUrl || '',
          technologies: data.technologies || [],
          features: data.features || [],
          githubUrl: data.githubUrl || '',
          liveUrl: data.liveUrl || '',
          status: data.status || 'Completed',
          featured: data.featured || false,
          displayOrder: data.displayOrder || 1,
        }))
        .catch(() => showToast('Failed to load project', 'error'))
        .finally(() => setLoading(false));
    }
  }, [id, isEdit, showToast]);

  const addTechnology = (tech) => {
    const value = tech || techInput.trim();
    if (value && !form.technologies.includes(value)) {
      setForm({ ...form, technologies: [...form.technologies, value] });
      setTechInput('');
    }
  };

  const removeTechnology = (tech) => {
    setForm({ ...form, technologies: form.technologies.filter((t) => t !== tech) });
  };

  const addFeature = () => {
    if (featureInput.trim()) {
      setForm({ ...form, features: [...form.features, featureInput.trim()] });
      setFeatureInput('');
    }
  };

  const removeFeature = (index) => {
    setForm({ ...form, features: form.features.filter((_, i) => i !== index) });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const { data } = await uploadProjectImage(file);
      setForm({ ...form, imageUrl: data.imageUrl });
      showToast('Image uploaded successfully');
    } catch (err) {
      showToast(getApiErrorMessage(err, 'Image upload failed.'), 'error');
    } finally {
      setUploading(false);
    }
  };

  const validateAndNormalizeUrl = (u) => {
    if (!u) return null;
    const tryParse = (val) => {
      try {
        return new URL(val).toString();
      } catch (err) {
        return null;
      }
    };

    // accept with or without scheme
    const asIs = tryParse(u);
    if (asIs) return asIs;
    const withHttps = tryParse(`https://${u}`);
    if (withHttps) return withHttps;
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      // Validate URLs
      const normalizedGithub = validateAndNormalizeUrl(form.githubUrl);
      const normalizedLive = validateAndNormalizeUrl(form.liveUrl);

      const newUrlErrors = { githubUrl: '', liveUrl: '' };
      if (form.githubUrl && !normalizedGithub) newUrlErrors.githubUrl = 'Invalid GitHub URL';
      if (form.liveUrl && !normalizedLive) newUrlErrors.liveUrl = 'Invalid Live Demo URL';
      setUrlErrors(newUrlErrors);

      if (newUrlErrors.githubUrl || newUrlErrors.liveUrl) {
        setSaving(false);
        showToast('Fix URL errors before saving.', 'error');
        return;
      }

      const payload = {
        ...form,
        githubUrl: normalizedGithub || null,
        liveUrl: normalizedLive || null,
      };
      if (isEdit) {
        await updateProject(id, payload);
        showToast('Project updated successfully');
      } else {
        await createProject(payload);
        showToast('Project created successfully');
      }
      navigate('/admin/projects');
    } catch (err) {
      showToast(getApiErrorMessage(err, 'Failed to save project.'), 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout title={isEdit ? 'Edit Project' : 'Add Project'}>
        <LoadingSpinner />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title={isEdit ? 'Edit Project' : 'Add Project'}>
      <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
        <div className="admin-card space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Project Title *</label>
            <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="admin-input" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Short Description *</label>
            <textarea required rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="admin-input" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Detailed Description</label>
            <textarea rows={4} value={form.detailedDescription} onChange={(e) => setForm({ ...form, detailedDescription: e.target.value })} className="admin-input" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Project Image</label>
            {form.imageUrl && (
              <img src={form.imageUrl} alt="Preview" className="w-48 h-32 object-cover rounded-lg mb-2 border" />
            )}
            <label className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 text-sm">
              <Upload size={16} />
              {uploading ? 'Uploading...' : 'Upload Image'}
              <input type="file" accept=".jpg,.jpeg,.png,.webp" onChange={handleImageUpload} className="hidden" disabled={uploading} />
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Technologies</label>
            <div className="flex flex-wrap gap-2 mb-2">
              {SUGGESTED_TECH.map((tech) => (
                <button key={tech} type="button" onClick={() => addTechnology(tech)} className="px-2 py-1 text-xs border border-gray-200 rounded hover:bg-gray-50">
                  + {tech}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <input value={techInput} onChange={(e) => setTechInput(e.target.value)} placeholder="Custom technology" className="admin-input flex-1" onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTechnology())} />
              <button type="button" onClick={() => addTechnology()} className="px-4 py-2 bg-gray-100 rounded-lg text-sm">Add</button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {form.technologies.map((tech) => (
                <span key={tech} className="inline-flex items-center gap-1 px-2 py-1 bg-indigo-50 text-indigo-700 rounded text-sm">
                  {tech}
                  <button type="button" onClick={() => removeTechnology(tech)}><X size={14} /></button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Features</label>
            <div className="flex gap-2">
              <input value={featureInput} onChange={(e) => setFeatureInput(e.target.value)} placeholder="Add a feature" className="admin-input flex-1" onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addFeature())} />
              <button type="button" onClick={addFeature} className="px-4 py-2 bg-gray-100 rounded-lg text-sm"><Plus size={16} /></button>
            </div>
            <ul className="mt-2 space-y-1">
              {form.features.map((feature, i) => (
                <li key={i} className="flex items-center justify-between text-sm bg-gray-50 px-3 py-2 rounded">
                  {feature}
                  <button type="button" onClick={() => removeFeature(i)} className="text-red-500"><X size={14} /></button>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">GitHub URL</label>
              <input value={form.githubUrl} onChange={(e) => setForm({ ...form, githubUrl: e.target.value })} className="admin-input" placeholder="https://github.com/..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Live Demo URL</label>
              <input value={form.liveUrl} onChange={(e) => setForm({ ...form, liveUrl: e.target.value })} className="admin-input" placeholder="https://..." />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status *</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="admin-input">
                {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Display Order *</label>
              <input type="number" required min={1} value={form.displayOrder} onChange={(e) => setForm({ ...form, displayOrder: parseInt(e.target.value) })} className="admin-input" />
            </div>
            <div className="flex items-end">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="rounded" />
                <span className="text-sm font-medium text-gray-700">Featured</span>
              </label>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <button type="submit" disabled={saving} className="px-6 py-2.5 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50">
            {saving ? 'Saving...' : isEdit ? 'Update Project' : 'Create Project'}
          </button>
          <button type="button" onClick={() => navigate('/admin/projects')} className="px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
            Cancel
          </button>
        </div>
      </form>

    </AdminLayout>
  );
}
