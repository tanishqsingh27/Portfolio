import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail } from 'lucide-react';
import { login } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { getApiErrorMessage } from '../../utils/helpers';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({ email: '', password: '', general: '' });
  const { isAuthenticated, loginUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) navigate('/admin/dashboard', { replace: true });
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({ email: '', password: '', general: '' });
    try {
      const { data } = await login({ email, password });
      loginUser(data);
      navigate('/admin/dashboard');
    } catch (err) {
      // Try to extract field-level validation errors from the API
      const resp = err?.response?.data;
      if (resp) {
        // Common shape: { errors: [{ param:'email', msg:'...' }, ...] }
        if (Array.isArray(resp.errors) && resp.errors.length > 0) {
          const fieldErrors = { email: '', password: '', general: '' };
          resp.errors.forEach((e) => {
            const key = e.param || e.field || 'general';
            const msg = e.msg || e.message || String(e);
            if (key === 'email' || key === 'password') fieldErrors[key] = msg;
            else fieldErrors.general += (fieldErrors.general ? ' ' : '') + msg;
          });
          setErrors(fieldErrors);
        } else if (resp.fieldErrors && typeof resp.fieldErrors === 'object') {
          setErrors({
            email: resp.fieldErrors.email || '',
            password: resp.fieldErrors.password || '',
            general: resp.message || '',
          });
        } else {
          setErrors({ email: '', password: '', general: getApiErrorMessage(err, 'Invalid email or password') });
        }
      } else {
        setErrors({ email: '', password: '', general: getApiErrorMessage(err, 'Invalid email or password') });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Admin Login</h1>
          <p className="text-gray-500 mt-2">Sign in to manage your portfolio</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 space-y-5">
          {errors.general && (
            <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm text-center">{errors.general}</div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="admin@example.com"
              />
              {errors.email && <p className="mt-2 text-sm text-red-600">{errors.email}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="••••••••"
              />
              {errors.password && <p className="mt-2 text-sm text-red-600">{errors.password}</p>}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
