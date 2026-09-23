import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Logo } from './Logo';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Products', to: '/catalog' },
  { label: 'CRO & CDMO', to: '/cro-cdmo-solutions' },
  { label: 'API Manufacturing', to: '/api-manufacturing' },
  { label: 'Infrastructure', to: '/infrastructure' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    // Check initial scroll position
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl border-b border-slate-200/90 shadow-[0_4px_24px_-4px_rgba(15,23,42,0.08),0_1px_2px_rgba(0,0,0,0.03)]'
          : 'bg-white/80 backdrop-blur-md border-b border-slate-200/50'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        <div
          className={`flex items-center justify-between transition-all duration-300 ${
            scrolled ? 'h-16 sm:h-18' : 'h-20 sm:h-24'
          }`}
        >
          {/* Brand Logo */}
          <div className="flex items-center shrink-0">
            <Link to="/" className="flex items-center py-1 group">
              <Logo
                variant="dark"
                imgClassName={scrolled ? 'h-11 sm:h-12 lg:h-13' : 'h-14 sm:h-16 lg:h-18'}
              />
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative py-1.5 font-heading text-[14px] transition-colors ${
                    isActive
                      ? 'text-[#0b3a91] font-bold'
                      : 'text-slate-700 font-semibold hover:text-[#0b3a91]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#0b3a91] rounded-full animate-in fade-in" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Action CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/contact"
              className={`inline-flex items-center gap-2 font-heading font-semibold tracking-wider uppercase rounded-full bg-[#0b3a91] text-white hover:bg-[#07286a] transition-all shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-[0.98] group ${
                scrolled
                  ? 'px-4 py-2 text-[11px]'
                  : 'px-5 py-2.5 text-xs'
              }`}
            >
              <span>Enquire</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2.5 rounded-lg text-slate-700 hover:text-[#0b3a91] hover:bg-slate-100 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white/98 backdrop-blur-xl border-t border-slate-200 shadow-xl">
          <div className="max-w-[1440px] mx-auto px-6 py-6 space-y-2">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`block py-3 px-3 rounded-lg font-heading text-[15px] font-semibold transition-colors ${
                    isActive
                      ? 'bg-blue-50/80 text-[#0b3a91]'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-[#0b3a91]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-3">
              <Link
                to="/contact"
                className="flex items-center justify-center gap-2 w-full py-3.5 px-4 rounded-xl font-heading text-sm font-semibold tracking-wider uppercase bg-[#0b3a91] text-white shadow-sm hover:bg-[#07286a]"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
