import { Link } from 'react-router-dom';

const SOCIAL_LINKS = [
  { label: 'Facebook', href: 'https://www.facebook.com/root.bd.studio/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/rootcreativestudio/' },
  { label: 'Instagram', href: 'https://www.linkedin.com/company/rootcreativestudio/' },
];

export default function Footer() {
  return (
    <footer className="bg-root-card border-t border-root-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <p className="font-heading text-2xl text-white mb-3">
              ROOT<span className="text-root-green">.</span>
            </p>
            <p className="text-root-muted text-sm font-body leading-relaxed">
              Creative Design & Motion Studio for Brands & Startups.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="font-heading text-sm text-white mb-4 tracking-widest uppercase">Navigate</p>
            <ul className="space-y-2">
              {[
                { to: '/', label: 'Home' },
                { to: '/work', label: 'Work' },
                { to: '/services', label: 'Services' },
                { to: '/about', label: 'About' },
                { to: '/contact', label: 'Contact' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-root-muted text-sm hover:text-root-green transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-heading text-sm text-white mb-4 tracking-widest uppercase">Get in Touch</p>
            <ul className="space-y-2 text-sm text-root-muted font-body">
              <li>
                <a href="mailto:root.bd.hub@gmail.com" className="hover:text-root-green transition-colors">
                  root.bd.hub@gmail.com
                </a>
              </li>
              <li>
                <a href="https://wa.me/8801794823231" target="_blank" rel="noreferrer" className="hover:text-root-green transition-colors">
                  +880 1794-823231
                </a>
              </li>
              <li>Dhaka, Bangladesh</li>
            </ul>

            <p className="font-heading text-sm text-white mt-6 mb-3 tracking-widest uppercase">Follow Us</p>
            <div className="flex gap-3 flex-wrap">
              {SOCIAL_LINKS.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-root-muted hover:text-root-green transition-colors border border-root-border hover:border-root-green px-2 py-1 rounded"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-root-border flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-root-muted text-xs font-body">
            © 2026 Root. Full IP transfer upon final payment.
          </p>
          <Link to="/admin/login" className="text-root-muted text-xs hover:text-root-green transition-colors">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}