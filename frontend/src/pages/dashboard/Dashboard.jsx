import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';

const TABS = ['Work', 'Services', 'Inquiries'];
const WORK_CATEGORIES = ['Motion Graphics', 'Visual Identity', 'Dynamic Ads', '2D Animation', 'Illustration'];

export default function Dashboard() {
  const { admin, logout, authHeader } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Work');

  // ── Work state ──
  const [works, setWorks] = useState([]);
  const [workForm, setWorkForm] = useState({ title: '', category: 'Motion Graphics' });
  const [workFile, setWorkFile] = useState(null);
  const [workLoading, setWorkLoading] = useState(false);
  const [workError, setWorkError] = useState('');
  const workFileRef = useRef();

  // ── Services state ──
  const [services, setServices] = useState([]);
  const [serviceForm, setServiceForm] = useState({ title: '', description: '' });
  const [serviceFile, setServiceFile] = useState(null);
  const [serviceLoading, setServiceLoading] = useState(false);
  const [serviceError, setServiceError] = useState('');
  const serviceFileRef = useRef();

  // ── Inquiries state ──
  const [inquiries, setInquiries] = useState([]);
  const [inquiryLoading, setInquiryLoading] = useState(false);

  // ── Fetch on mount ──
  useEffect(() => { fetchWorks(); fetchServices(); fetchInquiries(); }, []);

  const fetchWorks = async () => {
    try {
      const res = await axios.get('/api/work');
      setWorks(res.data);
    } catch (e) { console.error(e); }
  };

  const fetchServices = async () => {
    try {
      const res = await axios.get('/api/services');
      setServices(res.data);
    } catch (e) { console.error(e); }
  };

  const fetchInquiries = async () => {
    setInquiryLoading(true);
    try {
      const res = await axios.get('/api/contact', { headers: authHeader() });
      setInquiries(res.data);
    } catch (e) { console.error(e); }
    finally { setInquiryLoading(false); }
  };

  // ── Add Work ──
  const handleAddWork = async (e) => {
    e.preventDefault();
    setWorkError('');
    if (!workForm.title) { setWorkError('Title is required.'); return; }
    setWorkLoading(true);
    try {
      const data = new FormData();
      data.append('title', workForm.title);
      data.append('category', workForm.category);
      if (workFile) data.append('image', workFile);

      await axios.post('/api/work', data, {
        headers: { ...authHeader(), 'Content-Type': 'multipart/form-data' },
      });
      setWorkForm({ title: '', category: 'Motion Graphics' });
      setWorkFile(null);
      if (workFileRef.current) workFileRef.current.value = '';
      await fetchWorks();
    } catch (err) {
      setWorkError(err.response?.data?.message || 'Failed to add item.');
    } finally { setWorkLoading(false); }
  };

  // ── Delete Work ──
  const handleDeleteWork = async (id) => {
    if (!window.confirm('Delete this work item?')) return;
    try {
      await axios.delete(`/api/work/${id}`, { headers: authHeader() });
      setWorks(works.filter(w => w.id !== id));
    } catch (e) { e.alert('Failed to delete.'); }
  };

  // ── Add Service ──
  const handleAddService = async (e) => {
    e.preventDefault();
    setServiceError('');
    if (!serviceForm.title) { setServiceError('Title is required.'); return; }
    setServiceLoading(true);
    try {
      const data = new FormData();
      data.append('title', serviceForm.title);
      data.append('description', serviceForm.description);
      if (serviceFile) data.append('image', serviceFile);

      await axios.post('/api/services', data, {
        headers: { ...authHeader(), 'Content-Type': 'multipart/form-data' },
      });
      setServiceForm({ title: '', description: '' });
      setServiceFile(null);
      if (serviceFileRef.current) serviceFileRef.current.value = '';
      await fetchServices();
    } catch (err) {
      setServiceError(err.response?.data?.message || 'Failed to add item.');
    } finally { setServiceLoading(false); }
  };

  // ── Delete Service ──
  const handleDeleteService = async (id) => {
    if (!window.confirm('Delete this service?')) return;
    try {
      await axios.delete(`/api/services/${id}`, { headers: authHeader() });
      setServices(services.filter(s => s.id !== id));
    } catch (e) { e.alert('Failed to delete.'); }
  };

  // ── Delete Inquiry ──
  const handleDeleteInquiry = async (id) => {
    if (!window.confirm('Delete this inquiry?')) return;
    try {
      await axios.delete(`/api/contact/${id}`, { headers: authHeader() });
      setInquiries(inquiries.filter(i => i.id !== id));
    } catch (e) { e.alert('Failed to delete.'); }
  };

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-root-bg">
      {/* ── Dashboard Navbar ── */}
      <header className="bg-root-card border-b border-root-border px-4 sm:px-8 py-4 flex items-center justify-between">
        <p className="font-heading text-white text-lg">
          ROOT<span className="text-root-green">.</span> <span className="text-root-muted text-sm font-body ml-1">Dashboard</span>
        </p>
        <div className="flex items-center gap-4">
          <span className="text-root-muted text-sm font-body hidden sm:block">{admin?.username}</span>
          <button
            onClick={handleLogout}
            className="text-sm font-heading text-red-400 border border-red-400/30 px-3 py-1.5 rounded hover:bg-red-400/10 transition-colors"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Stats bar */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Work Items', count: works.length },
            { label: 'Services', count: services.length },
            { label: 'Inquiries', count: inquiries.length },
          ].map(({ label, count }) => (
            <div key={label} className="card-dark border border-root-border rounded-lg p-4 text-center">
              <p className="font-heading text-root-green text-2xl">{count}</p>
              <p className="text-root-muted text-xs font-body mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-root-border pb-4 overflow-x-auto">
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded text-xs font-heading tracking-wider uppercase whitespace-nowrap transition-all ${
                activeTab === tab
                  ? 'bg-root-green text-root-bg'
                  : 'border border-root-border text-root-muted hover:border-root-green hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* ══ WORK TAB ══ */}
        {activeTab === 'Work' && (
          <div className="space-y-8">
            {/* Add form */}
            <div className="card-dark border border-root-border rounded-lg p-6">
              <h2 className="font-heading text-white text-lg mb-5">Add Work Item</h2>
              <form onSubmit={handleAddWork} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-heading text-white mb-2">Title *</label>
                  <input
                    type="text"
                    value={workForm.title}
                    onChange={e => setWorkForm({ ...workForm, title: e.target.value })}
                    placeholder="Project title"
                    className="w-full bg-root-bg border border-root-border rounded px-4 py-2.5 text-white text-sm font-body placeholder-root-muted focus:outline-none focus:border-root-green transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-heading text-white mb-2">Category *</label>
                  <select
                    value={workForm.category}
                    onChange={e => setWorkForm({ ...workForm, category: e.target.value })}
                    className="w-full bg-root-bg border border-root-border rounded px-4 py-2.5 text-white text-sm font-body focus:outline-none focus:border-root-green transition-colors"
                  >
                    {WORK_CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-heading text-white mb-2">Image (optional)</label>
                  <input
                    type="file"
                    accept="image/*"
                    ref={workFileRef}
                    onChange={e => setWorkFile(e.target.files[0])}
                    className="w-full text-root-muted text-sm font-body file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-root-green file:text-root-bg file:font-heading file:text-xs file:cursor-pointer hover:file:bg-green-600"
                  />
                </div>
                {workError && <p className="sm:col-span-2 text-red-400 text-sm">{workError}</p>}
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={workLoading}
                    className="btn-primary font-heading tracking-wider text-sm disabled:opacity-60"
                  >
                    {workLoading ? 'Adding...' : 'Add Work Item'}
                  </button>
                </div>
              </form>
            </div>

            {/* List */}
            <div>
              <h3 className="font-heading text-white text-sm tracking-widest uppercase mb-4">
                All Work Items ({works.length})
              </h3>
              {works.length === 0 ? (
                <p className="text-root-muted text-sm font-body">No work items yet.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {works.map(item => (
                    <div key={item.id} className="card-dark border border-root-border rounded-lg overflow-hidden">
                      {/* Image */}
                      <div className="aspect-video bg-root-bg flex items-center justify-center">
                        {item.image_url ? (
                          <img src={item.image_url} alt={item.title} className="w-full h-full object-cover" />
                        ) : (
                          <p className="text-root-border text-xs">No image</p>
                        )}
                      </div>
                      {/* Info */}
                      <div className="p-4 flex items-center justify-between">
                        <div>
                          <p className="font-heading text-white text-sm">{item.title}</p>
                          <p className="text-root-green text-xs mt-0.5">{item.category}</p>
                        </div>
                        <button
                          onClick={() => handleDeleteWork(item.id)}
                          className="text-red-400 text-xs font-heading border border-red-400/30 px-3 py-1.5 rounded hover:bg-red-400/10 transition-colors ml-2 shrink-0"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ══ SERVICES TAB ══ */}
        {activeTab === 'Services' && (
          <div className="space-y-8">
            {/* Add form */}
            <div className="card-dark border border-root-border rounded-lg p-6">
              <h2 className="font-heading text-white text-lg mb-5">Add Service</h2>
              <form onSubmit={handleAddService} className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-sm font-heading text-white mb-2">Title *</label>
                  <input
                    type="text"
                    value={serviceForm.title}
                    onChange={e => setServiceForm({ ...serviceForm, title: e.target.value })}
                    placeholder="Service title"
                    className="w-full bg-root-bg border border-root-border rounded px-4 py-2.5 text-white text-sm font-body placeholder-root-muted focus:outline-none focus:border-root-green transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-heading text-white mb-2">Description</label>
                  <textarea
                    value={serviceForm.description}
                    onChange={e => setServiceForm({ ...serviceForm, description: e.target.value })}
                    rows={3}
                    placeholder="Short service description"
                    className="w-full bg-root-bg border border-root-border rounded px-4 py-2.5 text-white text-sm font-body placeholder-root-muted focus:outline-none focus:border-root-green transition-colors resize-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-heading text-white mb-2">Image (optional)</label>
                  <input
                    type="file"
                    accept="image/*"
                    ref={serviceFileRef}
                    onChange={e => setServiceFile(e.target.files[0])}
                    className="w-full text-root-muted text-sm font-body file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-root-green file:text-root-bg file:font-heading file:text-xs file:cursor-pointer hover:file:bg-green-600"
                  />
                </div>
                {serviceError && <p className="text-red-400 text-sm">{serviceError}</p>}
                <div>
                  <button
                    type="submit"
                    disabled={serviceLoading}
                    className="btn-primary font-heading tracking-wider text-sm disabled:opacity-60"
                  >
                    {serviceLoading ? 'Adding...' : 'Add Service'}
                  </button>
                </div>
              </form>
            </div>

            {/* List */}
            <div>
              <h3 className="font-heading text-white text-sm tracking-widest uppercase mb-4">
                All Services ({services.length})
              </h3>
              {services.length === 0 ? (
                <p className="text-root-muted text-sm font-body">No services yet.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {services.map(item => (
                    <div key={item.id} className="card-dark border border-root-border rounded-lg overflow-hidden">
                      <div className="aspect-video bg-root-bg flex items-center justify-center">
                        {item.image_url ? (
                          <img src={item.image_url} alt={item.title} className="w-full h-full object-cover" />
                        ) : (
                          <p className="text-root-border text-xs">No image</p>
                        )}
                      </div>
                      <div className="p-4 flex items-start justify-between gap-2">
                        <div>
                          <p className="font-heading text-white text-sm">{item.title}</p>
                          {item.description && (
                            <p className="text-root-muted text-xs mt-1 leading-relaxed line-clamp-2">{item.description}</p>
                          )}
                        </div>
                        <button
                          onClick={() => handleDeleteService(item.id)}
                          className="text-red-400 text-xs font-heading border border-red-400/30 px-3 py-1.5 rounded hover:bg-red-400/10 transition-colors shrink-0"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ══ INQUIRIES TAB ══ */}
        {activeTab === 'Inquiries' && (
          <div className="space-y-4">
            <h3 className="font-heading text-white text-sm tracking-widest uppercase mb-4">
              Contact Submissions ({inquiries.length})
            </h3>
            {inquiryLoading ? (
              <p className="text-root-muted text-sm">Loading...</p>
            ) : inquiries.length === 0 ? (
              <p className="text-root-muted text-sm font-body">No inquiries yet.</p>
            ) : (
              inquiries.map(inq => (
                <div key={inq.id} className="card-dark border border-root-border rounded-lg p-5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="font-heading text-white text-sm">{inq.name_company}</p>
                      <span className="text-xs font-heading border border-root-green text-root-green px-2 py-0.5 rounded">{inq.budget}</span>
                    </div>
                    <p className="text-root-muted text-sm font-body leading-relaxed">{inq.challenge}</p>
                    <p className="text-root-border text-xs font-body">
                      {new Date(inq.submitted_at).toLocaleString()}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDeleteInquiry(inq.id)}
                    className="text-red-400 text-xs font-heading border border-red-400/30 px-3 py-1.5 rounded hover:bg-red-400/10 transition-colors self-start shrink-0"
                  >
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}