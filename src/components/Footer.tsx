import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-[#061024] text-slate-400 pt-16 pb-10">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12 pb-12 border-b border-white/8">
          {/* Brand */}
          <div className="md:col-span-4">
            <div className="mb-4">
              <img src="/footer-logo.png" alt="Litha Life Sciences" className="h-12 w-auto object-contain" />
            </div>
            <p className="text-slate-500 text-xs leading-relaxed max-w-xs">
              Specialized pharmaceutical manufacturer of high-purity Active Pharmaceutical Ingredients, Advanced Intermediates, and Impurity Reference Standards.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h4 className="text-white font-heading font-bold text-xs tracking-wider uppercase mb-5">
              Navigation
            </h4>
            <div className="space-y-2.5">
              {[
                { label: 'Home', to: '/' },
                { label: 'About', to: '/about' },
                { label: 'Products', to: '/catalog' },
                { label: 'CRO & CDMO', to: '/cro-cdmo-solutions' },
                { label: 'API Manufacturing', to: '/api-manufacturing' },
                { label: 'Infrastructure', to: '/infrastructure' },
                { label: 'Quality', to: '/why-us' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="block text-xs text-slate-400 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="md:col-span-5">
            <h4 className="text-white font-heading font-bold text-xs tracking-wider uppercase mb-5">
              Contact
            </h4>
            <div className="space-y-3 text-xs">
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                <span className="text-slate-500 uppercase tracking-wider text-[10px] font-bold w-14 shrink-0">Email</span>
                <a href="mailto:info@lithalife.com" className="text-slate-300 hover:text-white transition-colors">
                  info@lithalife.com
                </a>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                <span className="text-slate-500 uppercase tracking-wider text-[10px] font-bold w-14 shrink-0">Phone</span>
                <a href="tel:+918790545679" className="text-slate-300 hover:text-white transition-colors font-mono">
                  +91 8790545679
                </a>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4">
                <span className="text-slate-500 uppercase tracking-wider text-[10px] font-bold w-14 shrink-0 mt-0.5">Office</span>
                <span className="text-slate-400 leading-relaxed">
                  #Block A-205, Pagadala Pride, Bachupally (V),
                  Medchal-Malkajigiri, Telangana, India — 500090
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Strip */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-slate-600">
          <p>&copy; {new Date().getFullYear()} Litha Life Sciences Private Limited. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>CIN & GST Registered</span>
            <span className="w-px h-3 bg-white/10" />
            <Link to="/contact" className="hover:text-slate-400 transition-colors">Enquiries</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
