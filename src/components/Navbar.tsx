import { useState, useEffect, useMemo, useRef, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowRight, Search, Phone, Mail, Loader2 } from 'lucide-react';
import { Logo } from './Logo';
import { ProductRecord } from '../data/productCatalog';
import { findBestProductMatch, loadProducts, productMatchesSearch } from '../services/products';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Products', to: '/catalog' },
  { label: 'CRO & CDMO', to: '/cro-cdmo-solutions' },
  { label: 'API Manufacturing', to: '/api-manufacturing' },
  { label: 'Infrastructure', to: '/infrastructure' },
  { label: 'Contact', to: '/contact' },
];

const CONTACT_PHONE_DISPLAY = '+91 8790545679';
const CONTACT_PHONE_HREF = 'tel:+918790545679';
const CONTACT_EMAIL = 'info@lithalife.com';
const CONTACT_EMAIL_HREF = 'mailto:info@lithalife.com';
const CONTACT_WHATSAPP_HREF = 'https://wa.me/918790545679';

function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.328-5.141-4.531-.141-.203-1.219-1.625-1.219-3.094s.781-2.188 1.047-2.484c.281-.297.609-.375.813-.375.203 0 .406.016.578.016.188 0 .438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.781 1.281 1.672 2.078 1.156 1.031 2.125 1.344 2.422 1.484.297.141.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.688-.141.281.109 1.766.828 2.063.984.297.156.5.234.578.359.078.125.078.734-.172 1.438z" />
    </svg>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState<ProductRecord[]>([]);
  const [productsLoaded, setProductsLoaded] = useState(false);
  const [isLoadingProducts, setIsLoadingProducts] = useState(false);
  const [isSubmittingSearch, setIsSubmittingSearch] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const searchContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname === '/catalog') {
      const params = new URLSearchParams(location.search);
      setSearchQuery(params.get('search') ?? '');
    }
  }, [location.pathname, location.search]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  async function ensureProductsLoaded(): Promise<ProductRecord[]> {
    if (productsLoaded) {
      return products;
    }

    setIsLoadingProducts(true);
    const result = await loadProducts();
    setProducts(result.data);
    setProductsLoaded(true);
    setIsLoadingProducts(false);
    return result.data;
  }

  const matchingSuggestions = useMemo(() => {
    const trimmed = searchQuery.trim();
    if (!trimmed || products.length === 0) {
      return [];
    }

    return products.filter((product) => productMatchesSearch(product, trimmed)).slice(0, 6);
  }, [products, searchQuery]);

  async function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    setDropdownOpen(false);

    if (!trimmed) {
      navigate('/catalog');
      return;
    }

    setIsSubmittingSearch(true);
    try {
      const catalogProducts = await ensureProductsLoaded();
      const exactMatch = findBestProductMatch(catalogProducts, trimmed);
      const catalogPath = `/catalog?search=${encodeURIComponent(trimmed)}`;

      if (exactMatch) {
        navigate(`/catalog/${exactMatch.id}`, {
          state: { catalogPath },
        });
      } else {
        navigate(catalogPath);
      }
    } finally {
      setIsSubmittingSearch(false);
    }
  }

  function handleSelectSuggestion(product: ProductRecord) {
    const trimmed = searchQuery.trim();
    setDropdownOpen(false);
    navigate(`/catalog/${product.id}`, {
      state: {
        catalogPath: trimmed ? `/catalog?search=${encodeURIComponent(trimmed)}` : '/catalog',
      },
    });
  }

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${scrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-[0_6px_28px_-6px_rgba(15,23,42,0.12),0_1px_2px_rgba(0,0,0,0.04)]'
          : 'bg-white/95 backdrop-blur-md'
        }`}
    >
      {/* Top Utility Bar Above Navbar: Logo + Search Bar + Contact Details */}
      <div className="border-b border-slate-200/80 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div
            className={`flex flex-wrap lg:flex-nowrap items-center justify-between gap-3 lg:gap-6 transition-all duration-300 ${scrolled ? 'py-2' : 'py-2.5 sm:py-3'
              }`}
          >
            {/* Brand Logo */}
            <Link to="/" className="order-1 flex items-center py-0.5 shrink-0 group">
              <Logo
                variant="dark"
                imgClassName={
                  scrolled ? 'h-12 sm:h-14 lg:h-16' : 'h-16 sm:h-18 lg:h-20'
                }
              />
            </Link>

            {/* Search Bar (Above Navbar) */}
            <div
              ref={searchContainerRef}
              className="order-3 lg:order-2 relative w-full lg:w-auto lg:flex-1 lg:max-w-xl"
            >
              <form
                onSubmit={handleSearchSubmit}
                role="search"
                aria-label="Search pharmaceutical catalog"
                className="flex items-center w-full rounded-full border border-slate-300/90 bg-slate-50/80 pl-3.5 pr-1 py-1 shadow-xs transition-all focus-within:bg-white focus-within:border-[#0b3a91] focus-within:ring-2 focus-within:ring-[#0b3a91]/15"
              >
                <Search className="w-4 h-4 text-slate-400 shrink-0 mr-2" />
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() => {
                    setDropdownOpen(true);
                    void ensureProductsLoaded();
                  }}
                  onChange={(event) => {
                    setSearchQuery(event.target.value);
                    setDropdownOpen(true);
                    if (!productsLoaded) {
                      void ensureProductsLoaded();
                    }
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Escape') {
                      setDropdownOpen(false);
                    }
                  }}
                  placeholder="Search API, impurity, CAT NO, CAS No..."
                  aria-label="Search API, impurity, CAT NO, or CAS Number"
                  className="w-full bg-transparent text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 outline-none py-1 font-sans"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setDropdownOpen(false);
                    }}
                    aria-label="Clear search"
                    className="p-1 text-slate-400 hover:text-slate-600 transition-colors mr-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="submit"
                  disabled={isSubmittingSearch}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0b3a91] hover:bg-[#07286a] disabled:opacity-60 text-white px-4 py-1.5 text-[11px] font-heading font-semibold uppercase tracking-wider transition-colors shrink-0 cursor-pointer"
                >
                  {isSubmittingSearch ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span className="hidden sm:inline">Finding</span>
                    </>
                  ) : (
                    <span>Search</span>
                  )}
                </button>
              </form>

              {/* Live Search Suggestions Dropdown */}
              {dropdownOpen && searchQuery.trim().length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden z-50">
                  {isLoadingProducts ? (
                    <div className="px-4 py-3 text-xs font-mono text-slate-500 flex items-center gap-2">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0b3a91]" />
                      Searching catalog...
                    </div>
                  ) : matchingSuggestions.length > 0 ? (
                    <div className="divide-y divide-slate-100">
                      {matchingSuggestions.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectSuggestion(item)}
                          className="w-full text-left px-4 py-2.5 hover:bg-slate-50 transition-colors flex items-center justify-between gap-3 cursor-pointer"
                        >
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-semibold text-slate-900 truncate">
                              {item.impurityName}
                            </p>
                            <p className="text-[11px] text-slate-500 truncate">
                              API: {item.apiName} &middot; CAS: {item.casNo}
                            </p>
                          </div>
                          <span className="shrink-0 font-mono text-[10px] font-semibold text-[#0b3a91] bg-blue-50 border border-blue-200/80 px-2 py-0.5 rounded">
                            {item.catNo}
                          </span>
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => {
                          setDropdownOpen(false);
                          navigate(`/catalog?search=${encodeURIComponent(searchQuery.trim())}`);
                        }}
                        className="w-full text-left px-4 py-2.5 bg-slate-50 hover:bg-blue-50/70 text-xs font-heading font-semibold text-[#0b3a91] flex items-center justify-between transition-colors cursor-pointer"
                      >
                        <span>View all catalog results for &ldquo;{searchQuery.trim()}&rdquo;</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setDropdownOpen(false);
                        navigate(`/catalog?search=${encodeURIComponent(searchQuery.trim())}`);
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-slate-50 text-xs text-slate-600 flex items-center justify-between transition-colors cursor-pointer"
                    >
                      <span>Search catalog for &ldquo;{searchQuery.trim()}&rdquo;</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#0b3a91]" />
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Contact Details Beside Search Bar: Phone, Mail, WhatsApp + Mobile Menu Toggle */}
            <div className="order-2 lg:order-3 flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              <a
                href={CONTACT_PHONE_HREF}
                title={`Call ${CONTACT_PHONE_DISPLAY}`}
                aria-label={`Phone ${CONTACT_PHONE_DISPLAY}`}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-slate-200 bg-slate-50/80 hover:bg-blue-50 hover:border-blue-200 text-slate-700 hover:text-[#0b3a91] transition-colors text-xs font-medium"
              >
                <Phone className="w-3.5 h-3.5 text-[#0b3a91] shrink-0" />
                <span className="hidden md:inline font-mono tracking-tight">
                  {CONTACT_PHONE_DISPLAY}
                </span>
              </a>

              <a
                href={CONTACT_EMAIL_HREF}
                title={`Email ${CONTACT_EMAIL}`}
                aria-label={`Email ${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-slate-200 bg-slate-50/80 hover:bg-blue-50 hover:border-blue-200 text-slate-700 hover:text-[#0b3a91] transition-colors text-xs font-medium"
              >
                <Mail className="w-3.5 h-3.5 text-[#0b3a91] shrink-0" />
                <span className="hidden md:inline">{CONTACT_EMAIL}</span>
              </a>

              <a
                href={CONTACT_WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                title="Chat on WhatsApp"
                aria-label="WhatsApp"
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 hover:text-emerald-800 transition-colors text-xs font-heading font-semibold"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">WhatsApp</span>
              </a>

              {/* Mobile Menu Button */}
              <button
                className="lg:hidden ml-0.5 p-2 rounded-lg text-slate-700 hover:text-[#0b3a91] hover:bg-slate-100 transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar (Desktop) */}
      <div className="hidden lg:block border-b border-slate-200/80 bg-slate-50/75">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center h-12">
            <div aria-hidden="true" />

            {/* Desktop Navigation Links (Centered) */}
            <nav className="flex items-center justify-center gap-6 xl:gap-8">
              {NAV_LINKS.map((link) => {
                const isActive = location.pathname === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`relative py-1.5 font-heading text-[13.5px] whitespace-nowrap transition-colors ${isActive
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
            <div className="flex items-center justify-self-end gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 font-heading font-semibold tracking-wider uppercase rounded-full bg-[#0b3a91] text-white hover:bg-[#07286a] transition-all shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-[0.98] px-4 py-1.5 text-[11px] group"
              >
                <span>Enquire</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white/98 backdrop-blur-xl border-b border-slate-200 shadow-xl">
          <div className="max-w-[1440px] mx-auto px-6 py-5 space-y-2">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`block py-2.5 px-3 rounded-lg font-heading text-[15px] font-semibold transition-colors ${isActive
                      ? 'bg-blue-50/80 text-[#0b3a91]'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-[#0b3a91]'
                    }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <div className="pt-3 mt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <a
                href={CONTACT_PHONE_HREF}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-50 text-xs font-mono font-medium text-slate-700 hover:text-[#0b3a91]"
              >
                <Phone className="w-3.5 h-3.5 text-[#0b3a91]" />
                <span>{CONTACT_PHONE_DISPLAY}</span>
              </a>
              <a
                href={CONTACT_EMAIL_HREF}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-50 text-xs font-medium text-slate-700 hover:text-[#0b3a91]"
              >
                <Mail className="w-3.5 h-3.5 text-[#0b3a91]" />
                <span>{CONTACT_EMAIL}</span>
              </a>
              <a
                href={CONTACT_WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-50 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>WhatsApp Us</span>
              </a>
            </div>

            <div className="pt-2">
              <Link
                to="/contact"
                className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl font-heading text-sm font-semibold tracking-wider uppercase bg-[#0b3a91] text-white shadow-sm hover:bg-[#07286a]"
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
