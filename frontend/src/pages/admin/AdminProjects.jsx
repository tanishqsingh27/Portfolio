import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Trash2, Eye } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import EmptyState from '../../components/EmptyState';
import ProjectModal from '../../components/ProjectModal';
import { deleteProject, getProjects } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { getApiErrorMessage } from '../../utils/helpers';

export default function AdminProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewProject, setViewProject] = useState(null);
  const { showToast } = useToast();

  const fetchProjects = () => {
    getProjects()
      .then(({ data }) => setProjects(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    try {
      await deleteProject(id);
      showToast('Project deleted successfully');
      fetchProjects();
    } catch (err) {
      showToast(getApiErrorMessage(err, 'Project could not be deleted.'), 'error');
    }
  };

  return (
    <AdminLayout title="Projects">
      <div className="flex justify-between items-center mb-6">
        <p className="text-gray-500 text-sm">{projects.length} project(s)</p>
        <Link
          to="/admin/projects/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700"
        >
          <Plus size={18} /> Add Project
        </Link>
      </div>

      {loading ? (
        <LoadingSpinner message="Loading projects..." />
      ) : projects.length === 0 ? (
        <EmptyState message="No projects found." />
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-6 py-3 font-medium text-gray-500">Title</th>
                  <th className="text-left px-6 py-3 font-medium text-gray-500">Status</th>
                  <th className="text-left px-6 py-3 font-medium text-gray-500">Featured</th>
                  <th className="text-left px-6 py-3 font-medium text-gray-500">Order</th>
                  <th className="text-right px-6 py-3 font-medium text-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {projects.map((project) => (
                  <tr key={project.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">{project.title}</td>
                    <td className="px-6 py-4 text-gray-500">{project.status}</td>
                    <td className="px-6 py-4">{project.featured ? 'Yes' : 'No'}</td>
                    <td className="px-6 py-4 text-gray-500">{project.displayOrder}</td>
                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => setViewProject(project)} className="p-2 text-gray-400 hover:text-indigo-600" title="View">
                          <Eye size={16} />
                        </button>
                        <Link to={`/admin/projects/edit/${project.id}`} className="p-2 text-gray-400 hover:text-indigo-600" title="Edit">
                          <Pencil size={16} />
                        </Link>
                        <button onClick={() => handleDelete(project.id)} className="p-2 text-gray-400 hover:text-red-600" title="Delete">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {viewProject && <ProjectModal project={viewProject} onClose={() => setViewProject(null)} />}
    </AdminLayout>
  );
}
