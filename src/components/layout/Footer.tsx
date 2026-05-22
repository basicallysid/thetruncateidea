import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-earth-deep text-earth-cream/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-5 group w-fit">
              <div className="w-9 h-9 bg-walnut rounded-xl flex items-center justify-center">
                <div className="w-3.5 h-3.5 bg-fern rounded-sm" />
              </div>
              <span className="font-bold text-lg tracking-tight text-earth-cream">
                TheTruncateIdea
              </span>
            </Link>
              <p className="text-sm leading-relaxed max-w-xs text-earth-cream/50 font-medium">
               A fully managed AI outbound service. We find prospects, write personalized outreach, and book meetings on your calendar — so your pipeline runs without you touching it.
             </p>
             <div className="flex gap-3 mt-6">
               <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-walnut-dark hover:bg-walnut border border-walnut/30 flex items-center justify-center text-earth-cream/60 hover:text-earth-cream transition-all duration-200"
                aria-label="Twitter">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.845L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
               <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-walnut-dark hover:bg-walnut border border-walnut/30 flex items-center justify-center text-earth-cream/60 hover:text-earth-cream transition-all duration-200"
                aria-label="LinkedIn">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-earth-cream font-bold text-sm uppercase tracking-widest mb-5">Product</h4>
            <ul className="space-y-3">
              {[
                { to: '/demo', label: 'Live Demo' },
                { to: '/capabilities', label: 'What We Do' },
                { to: '/contact', label: 'Contact' },
              ].map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm hover:text-earth-cream transition-colors duration-200 font-medium">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-earth-cream font-bold text-sm uppercase tracking-widest mb-5">Company</h4>
            <ul className="space-y-3">
              {[
                { to: '/contact', label: 'Contact Us' },
                { to: '/demo', label: 'See the Pipeline' },
              ].map((link, i) => (
                <li key={i}>
                  <Link to={link.to} className="text-sm hover:text-earth-cream transition-colors duration-200 font-medium">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-walnut/30 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs font-medium text-earth-cream/30">
            © {new Date().getFullYear()} TheTruncateIdea. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs font-medium text-earth-cream/30">
            <Link to="/privacy" className="hover:text-earth-cream/60 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-earth-cream/60 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
