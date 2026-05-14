import { useEffect, useState } from 'react';
import axios from 'axios';

const PLACEHOLDER_CARDS = [
  { id: 'p1', title: 'Motion Graphics', category: 'Motion Graphics', media: '/image/motion1.mp4', type: 'video' },
  { id: 'p2', title: 'Visual Identity', category: 'Visual Identity', media: '/image/visual.jpg', type: 'image' },
  { id: 'p3', title: 'Dynamic Ads', category: 'Dynamic Ads', media: '/image/add.png', type: 'image' },
  { id: 'p4', title: '2D Animation', category: '2D Animation', media: '/image/2d.mp4', type: 'video' },
  { id: 'p5', title: 'Illustration', category: 'Illustration', media: '/image/illustration.jpg', type: 'image' },
  { id: 'p6', title: 'Motion Graphics', category: 'Motion Graphics', media: '/image/motion2.mp4', type: 'video' },
];

const CATEGORIES = ['All', 'Motion Graphics', 'Visual Identity', 'Dynamic Ads', '2D Animation', 'Illustration'];

export default function Work() {
  const [works, setWorks] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/work')
      .then(res => setWorks(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const displayItems = works.length > 0 ? works : PLACEHOLDER_CARDS;

  const filtered = activeCategory === 'All'
    ? displayItems
    : displayItems.filter(item => item.category === activeCategory);

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <span className="block w-8 h-0.5 bg-root-green" />
            <p className="text-root-green text-xs font-heading tracking-widest uppercase">Portfolio</p>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl text-white">Our Work</h1>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-12">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded text-xs font-heading tracking-wider uppercase transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-root-green text-root-bg'
                  : 'border border-root-border text-root-muted hover:border-root-green hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="text-root-muted text-center py-20">Loading...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => {
              // DB items use image_url; placeholder items use media + type
              const isVideo = item.type === 'video' || (item.image_url && item.image_url.endsWith('.mp4'));
              const mediaSrc = item.image_url || item.media;

              return (
                <div
                  key={item.id}
                  className="card-dark group relative overflow-hidden aspect-square border border-root-border hover:border-root-green transition-all duration-300"
                >
                  {/* Media */}
                  {mediaSrc ? (
                    isVideo ? (
                      <video
                        src={mediaSrc}
                        className="w-full h-full object-cover absolute inset-0"
                        autoPlay
                        muted
                        loop
                        playsInline
                      />
                    ) : (
                      <img
                        src={mediaSrc}
                        alt={item.title}
                        className="w-full h-full object-cover absolute inset-0"
                      />
                    )
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <p className="text-root-border text-xs font-body">Add Photo</p>
                    </div>
                  )}

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-root-bg/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4">
                    <p className="font-heading text-white text-lg text-center">{item.title}</p>
                    <span className="mt-2 text-xs text-root-green font-heading tracking-widest uppercase border border-root-green px-3 py-1 rounded">
                      {item.category}
                    </span>
                  </div>

                  {/* Bottom label */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-root-bg/90 to-transparent p-4 group-hover:opacity-0 transition-opacity duration-300">
                    <p className="font-heading text-white text-sm">{item.title}</p>
                    <p className="text-root-green text-xs mt-0.5">{item.category}</p>
                  </div>

                  {/* Corner accents */}
                  <span className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-root-green opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-root-green opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}