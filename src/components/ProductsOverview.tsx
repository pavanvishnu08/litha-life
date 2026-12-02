import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Search } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ProductRecord } from '../data/productCatalog';
import { supabaseConfigMessage } from '../lib/supabase';
import { findBestProductMatch, loadProducts, productMatchesSearch } from '../services/products';
import { IconImpurities } from './icons/SciIcons';

const alphabet = ['#', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];

type ProductMiniNavCategory = 'all' | 'cmo' | 'impurities' | 'api-intermediates';

const MINI_NAV_OPTIONS: Array<{ id: ProductMiniNavCategory; label: string }> = [
  { id: 'all', label: 'All Products' },
  { id: 'cmo', label: 'CMO Products' },
  { id: 'impurities', label: 'Impurities' },
  { id: 'api-intermediates', label: 'API & Intermediates' },
];

const CMO_FOCUS_ITEMS = [
  {
    code: '01',
    title: 'Custom Synthesis & Route Scouting',
    detail: 'Bespoke organic synthesis and synthetic pathway evaluation tailored to client target molecules.',
  },
  {
    code: '02',
    title: 'Process Development & Optimization',
    detail: 'Refining reaction parameters, yield, and impurity profiles ahead of manufacturing transfer.',
  },
  {
    code: '03',
    title: 'Contract Manufacturing & Supply',
    detail: 'Structured batch execution, analytical release verification, and dependable supply continuity.',
  },
];

const API_INTERMEDIATE_ITEMS = [
  {
    code: '01',
    title: 'Active Pharmaceutical Ingredients (APIs)',
    detail: 'Development, scaling, and supply of active pharmaceutical ingredients for regulated markets.',
  },
  {
    code: '02',
    title: 'Pharmaceutical & Advanced Intermediates',
    detail: 'Multi-step synthetic intermediates supporting commercial drug substance manufacturing.',
  },
  {
    code: '03',
    title: 'Key Starting Materials (KSMs) & Raw Materials',
    detail: 'Qualified starting materials with consistent analytical profiles and supply reliability.',
  },
];

function normalizeCategoryParam(value: string | null): ProductMiniNavCategory {
  if (value === 'cmo' || value === 'impurities' || value === 'api-intermediates') {
    return value;
  }
  return 'all';
}

function getInitial(apiName: string) {
  const initial = apiName.trim().charAt(0).toUpperCase();
  return /^[A-Z]$/.test(initial) ? initial : '#';
}

function hasStructureImage(structure: string) {
  return /^https?:\/\//i.test(structure) || structure.startsWith('/');
}

export function ProductsOverview() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') ?? "");
  const [products, setProducts] = useState<ProductRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [selectedApi, setSelectedApi] = useState<string | null>(searchParams.get('api'));
  const activeCategory = normalizeCategoryParam(searchParams.get('category'));

  useEffect(() => {
    let isActive = true;

    loadProducts().then(result => {
      if (isActive) {
        setProducts(result.data);
        setLoadError(result.error);
        setIsLoading(false);
      }
    });

    return () => {
      isActive = false;
    };
  }, []);

  const apiGroups = useMemo(() => {
    const groups = new Map<string, ProductRecord[]>();

    products.forEach(product => {
      const apiName = product.apiName.trim();
      if (!apiName) {
        return;
      }

      const existing = groups.get(apiName) ?? [];
      groups.set(apiName, [...existing, product]);
    });

    return [...groups.entries()]
      .map(([apiName, impurities]) => ({
        apiName,
        initial: getInitial(apiName),
        impurities: impurities.sort((a, b) => a.impurityName.localeCompare(b.impurityName)),
      }))
      .sort((a, b) => a.apiName.localeCompare(b.apiName));
  }, [products]);

  const availableLetters = useMemo(
    () => new Set(apiGroups.map(group => group.initial)),
    [apiGroups]
  );

  const visibleApiGroups = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return apiGroups.filter(group => {
      const matchesLetter = Boolean(query) || !selectedLetter || group.initial === selectedLetter;
      const matchesSearch = !query || group.apiName.toLowerCase().includes(query) ||
        group.impurities.some(product => productMatchesSearch(product, query));

      return matchesLetter && matchesSearch;
    });
  }, [apiGroups, searchQuery, selectedLetter]);

  useEffect(() => {
    const nextSearch = searchParams.get('search') ?? "";
    setSearchQuery(nextSearch);
    setSelectedApi(searchParams.get('api'));
    setSelectedLetter(searchParams.get('letter'));
  }, [searchParams]);

  useEffect(() => {
    if (selectedLetter || apiGroups.length === 0) {
      return;
    }

    const preferredLetter = alphabet.find(letter => availableLetters.has(letter));
    setSelectedLetter(preferredLetter ?? null);
  }, [apiGroups.length, availableLetters, selectedLetter]);

  useEffect(() => {
    if (visibleApiGroups.length === 0) {
      setSelectedApi(null);
      return;
    }

    if (!selectedApi || !visibleApiGroups.some(group => group.apiName === selectedApi)) {
      setSelectedApi(visibleApiGroups[0].apiName);
    }
  }, [selectedApi, visibleApiGroups]);

  const selectedGroup = visibleApiGroups.find(group => group.apiName === selectedApi);
  const catalogPath = `/catalog?${new URLSearchParams({
    ...(activeCategory !== 'all' ? { category: activeCategory } : {}),
    ...(searchQuery.trim() ? { search: searchQuery.trim() } : {}),
    ...(selectedLetter ? { letter: selectedLetter } : {}),
    ...(selectedApi ? { api: selectedApi } : {}),
  }).toString()}`;

  function updateCatalogParams(next: {
    category?: ProductMiniNavCategory;
    search?: string;
    letter?: string | null;
    api?: string | null;
  }) {
    const params = new URLSearchParams(searchParams);

    if (next.category !== undefined) {
      if (next.category !== 'all') {
        params.set('category', next.category);
      } else {
        params.delete('category');
      }
    }

    if (next.search !== undefined) {
      if (next.search.trim()) {
        params.set('search', next.search.trim());
      } else {
        params.delete('search');
      }
    }

    if (next.letter !== undefined) {
      if (next.letter) {
        params.set('letter', next.letter);
      } else {
        params.delete('letter');
      }
    }

    if (next.api !== undefined) {
      if (next.api) {
        params.set('api', next.api);
      } else {
        params.delete('api');
      }
    }

    setSearchParams(params, { replace: true });
  }

  function handleCatalogSearchSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const match = findBestProductMatch(products, searchQuery);
    if (match) {
      navigate(`/catalog/${match.id}`, {
        state: {
          catalogPath: `/catalog?search=${encodeURIComponent(searchQuery.trim())}`,
        },
      });
    }
  }

  return (
    <section id="products" className="bg-slate-50 border-b border-slate-200">
      {/* Mini Navigation Bar for Product Categories */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Product category navigation"
            className="flex items-center gap-6 sm:gap-8 overflow-x-auto no-scrollbar"
          >
            {MINI_NAV_OPTIONS.map((option) => {
              const isActive = activeCategory === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => updateCatalogParams({ category: option.id })}
                  className={`relative py-3.5 font-heading text-xs sm:text-sm whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#0b3a91] font-bold'
                      : 'text-slate-600 font-medium hover:text-[#081633]'
                  }`}
                >
                  {option.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0b3a91]" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-18">
        {activeCategory === 'cmo' && (
          <div className="max-w-4xl">
            <div className="section-eyebrow mb-2">Contract Manufacturing Organization</div>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#081633] tracking-tight mb-4">
              CMO Products &amp; Custom Synthesis.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mb-10 max-w-2xl leading-relaxed">
              Litha Life Sciences partners with pharmaceutical organizations for contract development, custom organic synthesis, and commercial manufacturing supply.
            </p>

            <div className="bg-white border border-slate-200 divide-y divide-slate-200 mb-8">
              {CMO_FOCUS_ITEMS.map((item) => (
                <div key={item.code} className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                  <span className="font-mono text-xs font-bold text-[#0b3a91] shrink-0">
                    {item.code}
                  </span>
                  <div>
                    <h3 className="font-heading font-bold text-base text-[#081633]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="px-6 py-3 bg-[#081633] hover:bg-[#0b3a91] text-white font-heading text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                Request CMO Enquiry
              </Link>
              <Link
                to="/cro-cdmo-solutions"
                className="px-6 py-3 bg-white border border-slate-300 hover:border-[#0b3a91] text-[#081633] font-heading text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                Explore CRO &amp; CDMO Solutions
              </Link>
            </div>
          </div>
        )}

        {activeCategory === 'api-intermediates' && (
          <div className="max-w-4xl">
            <div className="section-eyebrow mb-2">Active Substances &amp; Building Blocks</div>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#081633] tracking-tight mb-4">
              APIs, Intermediates &amp; KSMs.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mb-10 max-w-2xl leading-relaxed">
              Precision pharmaceutical chemistry spanning Active Pharmaceutical Ingredients, Advanced Intermediates, Key Starting Materials, and raw materials.
            </p>

            <div className="bg-white border border-slate-200 divide-y divide-slate-200 mb-8">
              {API_INTERMEDIATE_ITEMS.map((item) => (
                <div key={item.code} className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                  <span className="font-mono text-xs font-bold text-[#0b3a91] shrink-0">
                    {item.code}
                  </span>
                  <div>
                    <h3 className="font-heading font-bold text-base text-[#081633]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            {apiGroups.length > 0 && (
              <div className="mb-8">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Documented Parent APIs in Reference Catalogue ({apiGroups.length})
                </h3>
                <div className="flex flex-wrap gap-2">
                  {apiGroups.map((group) => (
                    <button
                      key={group.apiName}
                      type="button"
                      onClick={() =>
                        updateCatalogParams({
                          category: 'impurities',
                          letter: group.initial,
                          api: group.apiName,
                        })
                      }
                      className="px-3 py-1.5 bg-white border border-slate-200 hover:border-[#0b3a91] text-xs font-medium text-[#081633] hover:text-[#0b3a91] transition-colors cursor-pointer"
                    >
                      {group.apiName} ({group.impurities.length})
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/api-manufacturing"
                className="px-6 py-3 bg-[#081633] hover:bg-[#0b3a91] text-white font-heading text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                Explore API Manufacturing
              </Link>
              <Link
                to="/contact"
                className="px-6 py-3 bg-white border border-slate-300 hover:border-[#0b3a91] text-[#081633] font-heading text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                Enquire About APIs &amp; Intermediates
              </Link>
            </div>
          </div>
        )}

        {(activeCategory === 'all' || activeCategory === 'impurities') && (
          <>
            <div className="max-w-3xl mb-10">
              <div className="section-eyebrow mb-2">Pharmaceutical Monograph Catalog</div>
              <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#081633] tracking-tight mb-4">
                {activeCategory === 'impurities'
                  ? 'Impurity Reference Standards.'
                  : 'APIs & Impurity Reference Standards.'}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mb-6">
                Search our comprehensive chemical repository of synthesized, isolated, and characterized impurity standards for commercial pharmaceuticals.
              </p>

          <form onSubmit={handleCatalogSearchSubmit} className="flex bg-white rounded border border-slate-300 p-1 w-full shadow-sm focus-within:ring-2 focus-within:ring-blue-600/15 focus-within:border-blue-600">
            <div className="relative flex-grow flex items-center">
              <Search className="ml-3 h-4 w-4 text-slate-400 shrink-0" />
              <input
                type="text"
                placeholder="Search API name, impurity name, CAT NO, CAS Number..."
                className="w-full bg-transparent px-3 py-2.5 outline-none text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 font-mono"
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  updateCatalogParams({ search: event.target.value, api: null });
                }}
              />
              <button
                type="submit"
                className="rounded bg-blue-700 px-5 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-blue-800 transition-colors shrink-0 mr-1"
              >
                Search
              </button>
            </div>
          </form>
        </div>

        {isLoading && (
          <div className="text-center py-16 text-slate-500 font-mono text-sm">
            Loading pharmaceutical database...
          </div>
        )}

        {!isLoading && loadError && (
          <div className="rounded border border-red-200 bg-red-50 p-6 text-red-900 text-xs font-mono">
            <p className="font-bold">Catalog data source error:</p>
            <p className="mt-1">{loadError}</p>
          </div>
        )}

        {!isLoading && !loadError && products.length > 0 && (
          <>
            {/* Alphabetical Filter Bar */}
            <div className="mb-6 flex flex-wrap gap-1.5 font-mono text-xs">
              {alphabet.map(letter => {
                const isAvailable = availableLetters.has(letter);
                const isActive = selectedLetter === letter;

                return (
                  <button
                    key={letter}
                    disabled={!isAvailable}
                    onClick={() => {
                      setSelectedLetter(letter);
                      updateCatalogParams({ letter, api: null });
                    }}
                    className={`h-9 w-9 rounded border font-bold transition-colors ${
                      isActive
                        ? 'bg-blue-700 text-white border-blue-700 shadow-sm'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-blue-600 hover:text-blue-700'
                    } disabled:bg-slate-100 disabled:text-slate-300 disabled:border-slate-200`}
                  >
                    {letter}
                  </button>
                );
              })}
            </div>

            {/* Split: API Selector Aside + Products Monograph Grid */}
            <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
              {/* API Names Sidebar */}
              <aside className="bg-white border border-slate-200 rounded shadow-sm overflow-hidden self-start">
                <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 text-xs font-mono font-bold uppercase tracking-wider text-slate-700">
                  Active Substances ({visibleApiGroups.length})
                </div>
                <div className="max-h-[640px] overflow-y-auto divide-y divide-slate-100">
                  {visibleApiGroups.map(group => (
                    <button
                      key={group.apiName}
                      onClick={() => {
                        setSelectedApi(group.apiName);
                        updateCatalogParams({ api: group.apiName });
                      }}
                      className={`w-full px-4 py-3 text-left transition-colors flex items-center justify-between ${
                        selectedApi === group.apiName
                          ? 'bg-blue-50/80 text-blue-800 font-bold border-l-4 border-l-blue-700'
                          : 'bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className="truncate pr-2 text-xs">{group.apiName}</span>
                      <span className="font-mono text-[10px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-500 shrink-0">
                        {group.impurities.length}
                      </span>
                    </button>
                  ))}
                </div>
              </aside>

              {/* Monograph Items Column */}
              <div>
                {selectedGroup && (
                  <div className="mb-4 flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-slate-200 pb-3">
                    <h3 className="text-xl font-heading font-bold text-slate-900">
                      {selectedGroup.apiName}
                    </h3>
                    <span className="text-xs font-mono text-slate-500">
                      {selectedGroup.impurities.length} impurity standards documented
                    </span>
                  </div>
                )}

                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  <AnimatePresence mode="popLayout">
                    {selectedGroup?.impurities.map(product => (
                      <motion.div
                        layout
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.15 }}
                        key={product.id}
                      >
                        <div className="bg-white border border-slate-200 rounded shadow-sm hover:border-blue-600 transition-all flex flex-col h-full overflow-hidden">
                          {/* Top Monograph Meta */}
                          <div className="bg-slate-50 px-3.5 py-2 border-b border-slate-200 flex items-center justify-between text-[11px] font-mono">
                            <span className="font-bold text-blue-800">
                              CAT: {product.catNo}
                            </span>
                            <span className="text-slate-500">
                              CAS: {product.casNo || 'N/A'}
                            </span>
                          </div>

                          {/* Structure Diagram Area */}
                          <div className="h-40 bg-white border-b border-slate-100 flex items-center justify-center p-3 relative">
                            {hasStructureImage(product.structure) ? (
                              <img
                                src={product.structure}
                                alt={product.impurityName}
                                loading="lazy"
                                decoding="async"
                                className="max-h-full max-w-full object-contain"
                              />
                            ) : (
                              <div className="flex flex-col items-center gap-1.5 text-slate-400">
                                <IconImpurities size={28} className="text-slate-300" />
                                <span className="text-[10px] font-mono text-slate-400 uppercase">Structure Pending</span>
                              </div>
                            )}
                          </div>

                          {/* Details */}
                          <div className="p-4 flex-1 flex flex-col justify-between">
                            <div>
                              <h4 className="font-heading font-bold text-sm text-slate-900 leading-snug mb-3 line-clamp-2">
                                {product.impurityName}
                              </h4>

                              <div className="space-y-1.5 text-xs font-mono border-t border-slate-100 pt-2.5">
                                <div className="flex justify-between">
                                  <span className="text-slate-400">Formula:</span>
                                  <span className="text-slate-800">{product.molecularFormula || 'N/A'}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-slate-400">Mol. Wt.:</span>
                                  <span className="text-slate-800">{product.molecularWeight || 'N/A'}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-slate-400">Inventory:</span>
                                  <span className="text-emerald-700 font-semibold">{product.inventoryStatus || 'In Stock'}</span>
                                </div>
                              </div>
                            </div>

                            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                              <Link
                                to={`/catalog/${product.id}`}
                                state={{ catalogPath }}
                                className="text-xs font-bold text-blue-700 hover:text-blue-900 flex items-center gap-1"
                              >
                                View Monograph <ArrowRight className="h-3 w-3" />
                              </Link>
                              <Link
                                to={`/contact?apiName=${encodeURIComponent(product.apiName)}&catNo=${encodeURIComponent(product.catNo)}`}
                                className="px-2.5 py-1 rounded bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-700 font-mono text-[11px] font-bold"
                              >
                                Quote
                              </Link>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </>
        )}

        {!isLoading && !loadError && supabaseConfigMessage && (
          <div className="rounded border border-amber-200 bg-amber-50 p-5 text-amber-900 text-xs font-mono">
            <p className="font-bold">Catalog Connection Note:</p>
            <p className="mt-1">{supabaseConfigMessage}</p>
          </div>
        )}

        {!isLoading && !loadError && !supabaseConfigMessage && visibleApiGroups.length === 0 && (
          <div className="text-center py-16 text-slate-500 font-mono text-xs">
            No products matched your search parameters.
          </div>
        )}
          </>
        )}
      </div>
    </section>
  );
}
