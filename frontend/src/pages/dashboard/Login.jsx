import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.username, form.password);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-root-bg flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <p className="font-heading text-3xl text-white">
            ROOT<span className="text-root-green">.</span>
          </p>
          <p className="text-root-muted text-xs font-body mt-2 tracking-widest uppercase">Admin Panel</p>
        </div>

        <div className="card-dark border border-root-border rounded-lg p-8">
          <h2 className="font-heading text-white text-xl mb-6">Sign In</h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-heading text-white mb-2">Username</label>
              <input
                type="text"
                name="username"
                value={form.username}
                onChange={handleChange}
                placeholder="admin"
                className="w-full bg-root-bg border border-root-border rounded px-4 py-3 text-white text-sm font-body placeholder-root-muted focus:outline-none focus:border-root-green transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-heading text-white mb-2">Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full bg-root-bg border border-root-border rounded px-4 py-3 text-white text-sm font-body placeholder-root-muted focus:outline-none focus:border-root-green transition-colors"
                required
              />
            </div>

            {error && (
              <p className="text-red-400 text-sm font-body">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary font-heading tracking-widest text-sm disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}