import { useState } from 'react';
import axios from 'axios';

export default function Contact() {
  const [form, setForm] = useState({ name_company: '', challenge: '', budget: '' });
  const [status, setStatus] = useState(null); // 'loading' | 'success' | 'error'
  const [message, setMessage] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name_company || !form.challenge || !form.budget) {
      setStatus('error');
      setMessage('Please fill in all fields.');
      return;
    }

    setStatus('loading');
    try {
      const res = await axios.post('/api/contact', form);
      setStatus('success');
      setMessage(res.data.message);
      setForm({ name_company: '', challenge: '', budget: '' });
    } catch (err) {
      setStatus('error');
      setMessage(err.response?.data?.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left — Info */}
          <div>
            <div className="flex items-center gap-4 mb-5">
              <span className="block w-8 h-0.5 bg-root-green" />
              <p className="text-root-green text-xs font-heading tracking-widest uppercase">Get In Touch</p>
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl text-white mb-6 leading-tight">
              Let's build something <span className="text-root-green">legendary</span> together.
            </h1>
            <p className="text-root-muted font-body text-base leading-relaxed mb-10">
              Tell us about your vision, and we'll help you root it in reality.
            </p>

            {/* Direct Line */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 border border-root-border rounded-lg p-4 bg-root-card">
                <span className="text-root-green text-xl">✉</span>
                <div>
                  <p className="text-xs text-root-muted font-body mb-0.5">Studio Email</p>
                  <a href="mailto:root.bd.hub@gmail.com" className="text-white text-sm font-body hover:text-root-green transition-colors">
                    root.bd.hub@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 border border-root-border rounded-lg p-4 bg-root-card">
                <span className="text-root-green text-xl">💬</span>
                <div>
                  <p className="text-xs text-root-muted font-body mb-0.5">WhatsApp</p>
                  <a href="https://wa.me/8801794823231" target="_blank" rel="noreferrer" className="text-white text-sm font-body hover:text-root-green transition-colors">
                    +880 1794-823231
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 border border-root-border rounded-lg p-4 bg-root-card">
                <span className="text-root-green text-xl">📍</span>
                <div>
                  <p className="text-xs text-root-muted font-body mb-0.5">Office Location</p>
                  <p className="text-white text-sm font-body">Dhaka, Bangladesh</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div className="card-dark border border-root-border rounded-lg p-8">
            {status === 'success' ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full border-2 border-root-green flex items-center justify-center mx-auto mb-6">
                  <span className="text-root-green text-2xl">✓</span>
                </div>
                <h3 className="font-heading text-white text-xl mb-3">Inquiry Sent!</h3>
                <p className="text-root-muted text-sm font-body leading-relaxed max-w-xs mx-auto">{message}</p>
                <button
                  onClick={() => setStatus(null)}
                  className="mt-6 text-root-green text-sm font-body underline underline-offset-4 hover:text-white transition-colors"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h2 className="font-heading text-white text-xl mb-6">Project Planner</h2>

                {/* Field 1 */}
                <div>
                  <label className="block text-white text-sm font-heading mb-2">
                    Who are you? <span className="text-root-green">*</span>
                  </label>
                  <input
                    type="text"
                    name="name_company"
                    value={form.name_company}
                    onChange={handleChange}
                    placeholder="Your Name & Company Name"
                    className="w-full bg-root-bg border border-root-border rounded px-4 py-3 text-white text-sm font-body placeholder-root-muted focus:outline-none focus:border-root-green transition-colors"
                  />
                </div>

                {/* Field 2 */}
                <div>
                  <label className="block text-white text-sm font-heading mb-2">
                    What is your brand's biggest visual challenge? <span className="text-root-green">*</span>
                  </label>
                  <textarea
                    name="challenge"
                    value={form.challenge}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Describe the project — Motion, Branding, or a complete Visual System?"
                    className="w-full bg-root-bg border border-root-border rounded px-4 py-3 text-white text-sm font-body placeholder-root-muted focus:outline-none focus:border-root-green transition-colors resize-none"
                  />
                </div>

                {/* Field 3 - Budget */}
                <div>
                  <label className="block text-white text-sm font-heading mb-2">
                    Project Budget (BDT) <span className="text-root-green">*</span>
                  </label>
                  <select
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    className="w-full bg-root-bg border border-root-border rounded px-4 py-3 text-white text-sm font-body focus:outline-none focus:border-root-green transition-colors appearance-none cursor-pointer"
                  >
                    <option value="" disabled>Select your budget range</option>
                    <option value="BDT 5000 – BDT 1,000(Starter / Single Asset)">BDT 500 – 1,000 (Starter / Single Asset)</option>
                    <option value="BDT 1,000 – BDT 5,000 (Standard / Growth Phase)">BDT 1,000 – 5,000 (Standard / Growth Phase)</option>
                    <option value="BDT 5,000+ (Premium / Complete Identity & Motion System)">BDT 5,000+ (Premium / Complete Identity & Motion System)</option>
                  </select>
                </div>

                {/* Error message */}
                {status === 'error' && (
                  <p className="text-red-400 text-sm font-body">{message}</p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full btn-primary font-heading tracking-widest text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? 'Sending...' : 'Send Project Inquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}