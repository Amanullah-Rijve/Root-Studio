import { Link } from 'react-router-dom';

import img1 from '../assets/img1.jpeg';
import img2 from '../assets/img2.jpeg';
import img3 from '../assets/img3.jpeg';
import rootLogo from '../assets/root.png';


const TEAM = [
  {
    name: 'Saint Arik Mondal',
    role: 'Founder & Creative Director',
    photo: img1,
  },
  {
    name: 'Mark Andrey Mandol',
    role: 'Founder & Creative Operations Lead',
    photo: img2,
  },
  {
    name: 'Albert Rupak Mondal',
    role: 'Senior Advisor',
    photo: img3,
  },
];

const VALUES = [
  {
    title: 'Consistent Brand Continuity',
    desc: 'We ensure a unified visual language across every digital and physical platform — so your brand always looks, feels, and speaks with one clear voice.',
  },
  {
    title: 'Direct Creative Access',
    desc: 'No account managers, no middlemen. You communicate directly with our lead creative team on every project, from first brief to final delivery.',
  },
  {
    title: 'Elite Standards',
    desc: 'Whether it\'s a single logo or a full motion system, we bring the same level of craft, intention, and attention to every single task — regardless of scale.',
  },
];

export default function About() {
  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── STUDIO MISSION ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          {/* Text */}
          <div>
            <div className="flex items-center gap-4 mb-5">
              <span className="block w-8 h-0.5 bg-root-green" />
              <p className="text-root-green text-xs font-heading tracking-widest uppercase">About ROOT</p>
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl text-white mb-6 leading-tight">
              More Than a Studio.<br />
              <span className="text-root-green">Your Creative Partner.</span>
            </h1>
            <p className="text-root-muted font-body text-base leading-relaxed mb-5">
              ROOT is a Dhaka-based creative design and motion studio built for brands and startups that refuse to blend in. We specialise in visual identity, motion graphics, 2D animation, illustration, and dynamic ad creatives — the full spectrum of visual communication, under one roof.
            </p>
            <p className="text-root-muted font-body text-base leading-relaxed mb-8">
              We don't just deliver files — we build visual legacies. Every project we take on is approached with the same level of care, honesty, and execution: from a startup's first logo to a complete motion system for a growing brand. Clear thinking, strong craft, and a commitment to consistency is what roots everything we do.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link to="/work" className="btn-primary font-heading tracking-wider text-sm inline-block">
                Our Work
              </Link>
              <Link
                to="/services"
                className="border border-root-green text-root-green font-heading text-sm px-6 py-3 rounded tracking-wider hover:bg-root-green hover:text-root-bg transition-all duration-200 inline-block"
              >
                Our Services
              </Link>
            </div>
          </div>

          {/* Studio Image Card */}
          <div className="w-full aspect-square sm:aspect-video lg:aspect-square card-dark border border-root-border relative overflow-hidden flex items-center justify-center bg-root-bg">
            <img
              src={rootLogo}
              alt="ROOT Studio"
              className="w-full h-full object-contain p-8"
            />
            <span className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-root-green" />
            <span className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-root-green" />
            <span className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-root-green" />
            <span className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-root-green" />
          </div>
        </div>

        {/* ── CONTACT INFO ── */}
        <div className="flex flex-wrap gap-6 mb-24">
          <div className="flex items-center gap-3">
            <span className="text-root-green text-lg">✉</span>
            <a href="mailto:root.bd.hub@gmail.com" className="text-root-muted text-sm font-body hover:text-root-green transition-colors">
              root.bd.hub@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-root-green text-lg">📍</span>
            <span className="text-root-muted text-sm font-body">Dhaka, Bangladesh</span>
          </div>
        </div>

        {/* ── LEADERSHIP TEAM ── */}
        <div className="mb-24">
          <div className="flex items-center gap-4 mb-5">
            <span className="block w-8 h-0.5 bg-root-green" />
            <p className="text-root-green text-xs font-heading tracking-widest uppercase">The Team</p>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl text-white mb-10">Leadership</h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {TEAM.map(({ name, role, photo }) => (
              <div
                key={name}
                className="card-dark border border-root-border hover:border-root-green transition-colors text-center group overflow-hidden"
              >
                {/* Photo */}
                <div className="w-full aspect-square overflow-hidden">
                  <img
                    src={photo}
                    alt={name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                {/* Info */}
                <div className="p-5">
                  <h3 className="font-heading text-white text-base mb-1">{name}</h3>
                  <p className="text-root-green text-xs font-body tracking-wide">{role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── THE ROOT PROMISE ── */}
        <div className="mb-24">
          <div className="flex items-center gap-4 mb-5">
            <span className="block w-8 h-0.5 bg-root-green" />
            <p className="text-root-green text-xs font-heading tracking-widest uppercase">Our Values</p>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl text-white mb-10">The Root Promise</h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {VALUES.map(({ title, desc }) => (
              <div key={title} className="card-dark p-6 border border-root-border hover:border-root-green transition-colors group">
                <span className="block w-8 h-0.5 bg-root-green mb-4 group-hover:w-12 transition-all duration-300" />
                <h4 className="font-heading text-white text-lg mb-3">{title}</h4>
                <p className="text-root-muted text-sm font-body leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── PARTNERSHIP CTA ── */}
        <div className="text-center border border-root-border rounded-lg p-12 bg-root-card">
          <h2 className="font-heading text-3xl sm:text-4xl text-white mb-4">
            Ready for a long-term <span className="text-root-green">creative ally?</span>
          </h2>
          <p className="text-root-muted font-body mb-8 max-w-lg mx-auto text-sm leading-relaxed">
            Secure dedicated production slots, long-term brand strategy, and guaranteed IP transfer upon every milestone. Built for brands that are in it for the long run.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-primary font-heading tracking-wider text-sm inline-block">
              Apply for a Partnership
            </Link>
            <Link
              to="/contact"
              className="text-root-muted text-sm font-body underline underline-offset-4 hover:text-white transition-colors self-center"
            >
              Or, Start a One-Off Project
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}