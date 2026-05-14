import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="pt-16">
      {/* ── HERO SECTION ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-root-bg via-[#0d1208] to-root-bg" />
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(circle at 30% 50%, #5FB644 0%, transparent 50%), radial-gradient(circle at 70% 20%, #5FB644 0%, transparent 40%)',
          }}
        />

        {/* BANNER CARD — replace contents with your image/video */}
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <div className="w-full max-w-5xl h-[60vh] card-dark border-2 border-dashed border-root-border flex items-center justify-center relative overflow-hidden">
            {/* Placeholder label */}
            <div className="text-center z-10">
              <p className="text-root-muted text-xs font-body tracking-widest uppercase mb-2">
                Banner / Hero Media
              </p>
              <p className="text-root-border text-xs">
                Replace this card with your image or video
              </p>
            </div>
            {/* Corner decorations */}
            <span className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-root-green" />
            <span className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-root-green" />
            <span className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-root-green" />
            <span className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-root-green" />
          </div>
        </div>

        {/* Hero text overlay */}
        <div className="relative z-10 text-center px-4 max-w-4xl mt-80 sm:mt-72">
          <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl text-white leading-tight mb-5">
            Visual & Motion Systems for the{' '}
            <span className="text-root-green">Next Generation</span> of Brands
          </h1>
          <p className="text-root-muted font-body text-base sm:text-lg max-w-2xl mx-auto mb-8">
            We build clear, engaging visual communication with a focus on consistency, clarity, and execution.
          </p>
          <Link to="/work" className="btn-primary font-heading tracking-widest text-sm inline-block">
            Explore Work
          </Link>
        </div>
      </section>

      {/* ── FEATURED PROJECTS ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex items-center gap-4 mb-12">
          <span className="block w-8 h-0.5 bg-root-green" />
          <p className="text-root-green text-xs font-heading tracking-widest uppercase">Featured Work</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

          {/* Project card 1 — Poster image */}
          <div className="card-dark group cursor-pointer aspect-video relative overflow-hidden border border-root-border hover:border-root-green transition-colors duration-300">
            <img
              src="/image/poster1.jpg"
              alt="Pabon Ritchil"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-root-bg/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center">
              <p className="text-white font-heading text-lg mb-1">Pabon Ritchil</p>
              <p className="text-root-green text-xs font-heading tracking-widest uppercase">Stone Engrave / Business Card</p>
            </div>
            {/* Corner accents on hover */}
            <span className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-root-green opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-root-green opacity-0 group-hover:opacity-100 transition-opacity" />
            {/* Always visible bottom label */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-root-bg/90 to-transparent p-4 group-hover:opacity-0 transition-opacity duration-300">
              <p className="text-white font-heading text-sm">Pabon Ritchil</p>
              <p className="text-root-green text-xs mt-0.5">Stone Engrave / Business Card</p>
            </div>
          </div>

          {/* Project card 2 — Video */}
          <div className="card-dark group cursor-pointer aspect-video relative overflow-hidden border border-root-border hover:border-root-green transition-colors duration-300">
            <video
              src="/image/hvideo.mp4"
              className="w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
            />
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-root-bg/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center">
              <p className="text-white font-heading text-lg mb-1">Motion Product Video</p>
              <p className="text-root-green text-xs font-heading tracking-widest uppercase">Motion Graphics</p>
            </div>
            {/* Corner accents on hover */}
            <span className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-root-green opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-root-green opacity-0 group-hover:opacity-100 transition-opacity" />
            {/* Always visible bottom label */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-root-bg/90 to-transparent p-4 group-hover:opacity-0 transition-opacity duration-300">
              <p className="text-white font-heading text-sm">Motion Product Video</p>
              <p className="text-root-green text-xs mt-0.5">Motion Graphics</p>
            </div>
          </div>

        </div>
      </section>

      {/* ── CORE IDENTITY ── */}
      <section className="border-t border-root-border bg-root-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl text-white mb-6">
            Elegance Rooted in <span className="text-root-green">Creation</span>
          </h2>
          <p className="text-root-muted font-body text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            We believe good design should be clear, honest, and effective. We approach every project with the same level of care and attention — because every brand deserves a visual system built to last.
          </p>
        </div>
      </section>
    </div>
  );
}