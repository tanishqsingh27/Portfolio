import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FolderKanban, Star, Wrench, Trophy, Mail } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import { getDashboardStats } from '../../services/api';

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="admin-card">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{label}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon size={24} />
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardStats()
      .then(({ data }) => setStats(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <AdminLayout title="Dashboard">
        <LoadingSpinner message="Loading dashboard..." />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="Dashboard">
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        <StatCard icon={FolderKanban} label="Total Projects" value={stats?.totalProjects || 0} color="bg-blue-100 text-blue-600" />
        <StatCard icon={Star} label="Featured Projects" value={stats?.featuredProjects || 0} color="bg-yellow-100 text-yellow-600" />
        <StatCard icon={Wrench} label="Skills" value={stats?.totalSkills || 0} color="bg-green-100 text-green-600" />
        <StatCard icon={Trophy} label="Achievements" value={stats?.totalAchievements || 0} color="bg-purple-100 text-purple-600" />
        <StatCard icon={Mail} label="Unread Messages" value={stats?.unreadMessages || 0} color="bg-red-100 text-red-600" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="admin-card">
          <h3 className="font-semibold text-gray-900 mb-4">Recent Projects</h3>
          {stats?.recentProjects?.length > 0 ? (
            <div className="space-y-3">
              {stats.recentProjects.map((project) => (
                <div key={project.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{project.title}</p>
                    <p className="text-xs text-gray-500">{project.status}</p>
                  </div>
                  <Link to={`/admin/projects/edit/${project.id}`} className="text-xs text-indigo-600 hover:underline">
                    Edit
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-sm">No projects yet.</p>
          )}
        </div>

        <div className="admin-card">
          <h3 className="font-semibold text-gray-900 mb-4">Recent Messages</h3>
          {stats?.recentMessages?.length > 0 ? (
            <div className="space-y-3">
              {stats.recentMessages.map((msg) => (
                <div key={msg.id} className="flex items-start gap-3 py-2 border-b border-gray-100 last:border-0">
                  <span className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${msg.read ? 'bg-gray-300' : 'bg-indigo-500'}`} />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 text-sm">{msg.name}</p>
                    <p className="text-xs text-gray-500 truncate">{msg.subject}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-sm">No messages yet.</p>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
