import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import EmptyState from '../../components/EmptyState';
import { createSkill, deleteSkill, getSkills, updateSkill } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { getApiErrorMessage } from '../../utils/helpers';

const CATEGORIES = ['Languages', 'Frontend', 'Backend', 'Database', 'DevOps & Cloud', 'Tools', 'Other'];

export default function AdminSkills() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ name: '', category: 'Languages', displayOrder: 1 });
  const { showToast } = useToast();

  const fetchSkills = () => {
    getSkills().then(({ data }) => setSkills(data)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchSkills(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await updateSkill(editId, form);
        showToast('Skill updated');
      } else {
        await createSkill(form);
        showToast('Skill created');
      }
      setShowForm(false);
      setEditId(null);
      setForm({ name: '', category: 'Languages', displayOrder: 1 });
      fetchSkills();
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    }
  };

  const handleEdit = (skill) => {
    setEditId(skill.id);
    setForm({ name: skill.name, category: skill.category, displayOrder: skill.displayOrder });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this skill?')) return;
    try {
      await deleteSkill(id);
      showToast('Skill deleted');
      fetchSkills();
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    }
  };

  return (
    <AdminLayout title="Skills">
      <div className="flex justify-end mb-6">
        <button onClick={() => { setShowForm(true); setEditId(null); setForm({ name: '', category: 'Languages', displayOrder: skills.length + 1 }); }} className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm">
          <Plus size={18} /> Add Skill
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="admin-card mb-6 grid sm:grid-cols-4 gap-4 items-end">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="admin-input" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="admin-input">
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Order</label>
            <input type="number" required value={form.displayOrder} onChange={(e) => setForm({ ...form, displayOrder: parseInt(e.target.value) })} className="admin-input" />
          </div>
          <div className="flex gap-2">
            <button type="submit" className="px-4 py-2.5 bg-indigo-600 text-white rounded-lg text-sm">{editId ? 'Update' : 'Add'}</button>
            <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2.5 border rounded-lg text-sm">Cancel</button>
          </div>
        </form>
      )}

      {loading ? <LoadingSpinner /> : skills.length === 0 ? <EmptyState message="No skills available." /> : (
        <div className="bg-white rounded-xl border overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b"><tr>
              <th className="text-left px-6 py-3 text-gray-500">Name</th>
              <th className="text-left px-6 py-3 text-gray-500">Category</th>
              <th className="text-left px-6 py-3 text-gray-500">Order</th>
              <th className="text-right px-6 py-3 text-gray-500">Actions</th>
            </tr></thead>
            <tbody className="divide-y">
              {skills.map((skill) => (
                <tr key={skill.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium">{skill.name}</td>
                  <td className="px-6 py-4 text-gray-500">{skill.category}</td>
                  <td className="px-6 py-4 text-gray-500">{skill.displayOrder}</td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => handleEdit(skill)} className="p-2 text-gray-400 hover:text-indigo-600"><Pencil size={16} /></button>
                    <button onClick={() => handleDelete(skill.id)} className="p-2 text-gray-400 hover:text-red-600"><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminLayout>
  );
}
