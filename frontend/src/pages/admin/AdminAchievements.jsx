import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import EmptyState from '../../components/EmptyState';
import { createAchievement, deleteAchievement, getAchievements, updateAchievement } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { getApiErrorMessage } from '../../utils/helpers';

export default function AdminAchievements() {
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ title: '', description: '', displayOrder: 1 });
  const { showToast } = useToast();

  const fetchData = () => getAchievements().then(({ data }) => setAchievements(data)).finally(() => setLoading(false));
  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) { await updateAchievement(editId, form); showToast('Achievement updated'); }
      else { await createAchievement(form); showToast('Achievement created'); }
      setShowForm(false); setEditId(null); setForm({ title: '', description: '', displayOrder: 1 }); fetchData();
    } catch (err) { showToast(getApiErrorMessage(err), 'error'); }
  };

  return (
    <AdminLayout title="Achievements">
      <div className="flex justify-end mb-6">
        <button onClick={() => { setShowForm(true); setEditId(null); }} className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm"><Plus size={18} /> Add Achievement</button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="admin-card mb-6 grid sm:grid-cols-4 gap-4 items-end">
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Title</label><input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="admin-input" placeholder="325+" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Description</label><input required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="admin-input" placeholder="LeetCode Problems Solved" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Order</label><input type="number" required value={form.displayOrder} onChange={(e) => setForm({ ...form, displayOrder: parseInt(e.target.value) })} className="admin-input" /></div>
          <div className="flex gap-2">
            <button type="submit" className="px-4 py-2.5 bg-indigo-600 text-white rounded-lg text-sm">{editId ? 'Update' : 'Add'}</button>
            <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2.5 border rounded-lg text-sm">Cancel</button>
          </div>
        </form>
      )}

      {loading ? <LoadingSpinner /> : achievements.length === 0 ? <EmptyState message="No achievements added." /> : (
        <div className="bg-white rounded-xl border overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b"><tr>
              <th className="text-left px-6 py-3 text-gray-500">Title</th>
              <th className="text-left px-6 py-3 text-gray-500">Description</th>
              <th className="text-left px-6 py-3 text-gray-500">Order</th>
              <th className="text-right px-6 py-3 text-gray-500">Actions</th>
            </tr></thead>
            <tbody className="divide-y">
              {achievements.map((a) => (
                <tr key={a.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-bold text-indigo-600">{a.title}</td>
                  <td className="px-6 py-4 text-gray-500">{a.description}</td>
                  <td className="px-6 py-4">{a.displayOrder}</td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => { setEditId(a.id); setForm({ title: a.title, description: a.description, displayOrder: a.displayOrder }); setShowForm(true); }} className="p-2 text-gray-400 hover:text-indigo-600"><Pencil size={16} /></button>
                    <button onClick={async () => { if (window.confirm('Delete?')) { await deleteAchievement(a.id); showToast('Deleted'); fetchData(); } }} className="p-2 text-gray-400 hover:text-red-600"><Trash2 size={16} /></button>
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
