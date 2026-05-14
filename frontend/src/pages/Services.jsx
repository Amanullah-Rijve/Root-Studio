import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const PLACEHOLDER_SERVICES = [
  { id: 's1', title: 'Visual Identity', description: 'Branding, Logos, and Visual Systems.', image: '/image/svisual.png' },
  { id: 's2', title: 'Motion Graphics', description: '2D Animation, Short-form Ads, and Cinematic Motion.', image: '/image/smotion.png' },
  { id: 's3', title: 'Illustration', description: 'Portrait, Character Design, Environment & Custom Elements.', image: '/image/sillustration.png' },
  { id: 's4', title: 'Startup Support', description: 'Social Media and Ad Creatives.', image: '/image/sstartup.png' },
  { id: 's5', title: 'Dynamic Ads', description: 'High-converting animated ads for digital platforms.', image: '/image/ads.png' },
  { id: 's6', title: 'Brand Consulting', description: 'Strategic visual direction for growing brands.', image: '/image/brand.png' },
];

const WORKFLOW = [
  { step: '01', title: 'Discovery', desc: 'Auditing your brand\'s biggest visual challenges.' },
  { step: '02', title: 'Concepts', desc: 'Two unique creative directions provided for every project.' },
  { step: '03', title: 'Refinement', desc: 'Two revision rounds per deliverable, ensuring perfection.' },
  { step: '04', title: 'Handover', desc: 'Full IP transfer and complete asset delivery.' },
];

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/services')
      .then(res => setServices(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const displayItems = services.length > 0 ? services : PLACEHOLDER_SERVICES;

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <span className="block w-8 h-0.5 bg-root-green" />
            <p className="text-root-green text-xs font-heading tracking-widest uppercase">What We Do</p>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl text-white">Core Capabilities</h1>
        </div>

        {/* Services Grid */}
        {loading ? (
          <div className="text-root-muted text-center py-20">Loading...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
            {displayItems.map((item) => {
              const imageSrc = item.image_url || item.image;
              return (
                <div
                  key={item.id}
                  className="card-dark group relative overflow-hidden border border-root-border hover:border-root-green transition-all duration-300"
                >
                  {/* Image area */}
                  <div className="aspect-video w-full bg-root-bg relative overflow-hidden">
                    {imageSrc ? (
                      <img
                        src={imageSrc}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <p className="text-root-border text-xs font-body">Add Photo</p>
                      </div>
                    )}
                    {/* Corner accents on hover */}
                    <span className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-root-green opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-root-green opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  {/* Text */}
                  <div className="p-5">
                    <h3 className="font-heading text-white text-lg mb-2">{item.title}</h3>
                    <p className="text-root-muted text-sm font-body leading-relaxed">
                      {item.description || 'Service description goes here.'}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* The ROOT Workflow */}
        <div className="border-t border-root-border pt-20 mb-20">
          <div className="flex items-center gap-4 mb-12">
            <span className="block w-8 h-0.5 bg-root-green" />
            <p className="text-root-green text-xs font-heading tracking-widest uppercase">Process</p>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl text-white mb-12">The Root Workflow</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORKFLOW.map(({ step, title, desc }) => (
              <div key={step} className="card-dark p-6 border border-root-border hover:border-root-green transition-colors">
                <p className="font-heading text-root-green text-3xl mb-3">{step}</p>
                <h4 className="font-heading text-white text-lg mb-2">{title}</h4>
                <p className="text-root-muted text-sm font-body leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center border border-root-border rounded-lg p-12 bg-root-card">
          <h2 className="font-heading text-3xl sm:text-4xl text-white mb-4">
            Ready to Grow Your <span className="text-root-green">Brand?</span>
          </h2>
          <p className="text-root-muted font-body mb-8 max-w-md mx-auto">
            Let's turn your vision into a visual system that works.
          </p>
          <Link to="/contact" className="btn-primary font-heading tracking-widest text-sm inline-block">
            Start a Project
          </Link>
        </div>
      </div>
    </div>
  );
}