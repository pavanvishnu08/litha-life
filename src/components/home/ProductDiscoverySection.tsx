import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ProductRecord } from '../../data/productCatalog';
import {
  findBestProductMatch,
  loadProducts,
  productMatchesSearch,
} from '../../services/products';

const PORTFOLIO_CATEGORIES = [
  {
    code: '01',
    title: 'Active Pharmaceutical Ingredients (APIs)',
    detail: 'Developed and manufactured for domestic and international partners.',
    to: '/api-manufacturing',
  },
  {
    code: '02',
    title: 'Pharmaceutical & Advanced Intermediates',
    detail: 'Synthetic intermediates and Key Starting Materials (KSMs).',
    to: '/api-manufacturing',
  },
  {
    code: '03',
    title: 'Impurity Reference Standards',
    detail: 'Synthesized, isolated, and characterized impurity monographs.',
    to: '/catalog',
  },
  {
    code: '04',
    title: 'Custom Synthesis & Related Compounds',
    detail: 'Targeted research synthesis and analytical support.',
    to: '/cro-cdmo-solutions',
  },
];

function isValidField(value: string | undefined | null) {
  return Boolean(value && value !== 'To be updated' && value !== 'N/A');
}

export function ProductDiscoverySection() {
  const [products, setProducts] = useState<ProductRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedApi, setSelectedApi] = useState<string>('all');

  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    let active = true;
    loadProducts().then((result) => {
      if (!active) return;
      setProducts(result.data);
      setLoadError(result.error);
      setIsLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const hasCasData = useMemo(
    () => products.some((item) => isValidField(item.casNo)),
    [products]
  );

  const hasFeatured = useMemo(
    () => products.some((item) => item.isFeatured),
    [products]
  );

  const hasImpurityRecords = useMemo(
    () => products.some((item) => isValidField(item.impurityName)),
    [products]
  );

  const availableCategories = useMemo(() => {
    if (products.length === 0) return [];
    const list = [{ id: 'all', label: `All (${products.length})` }];
    if (hasImpurityRecords) {
      list.push({ id: 'impurities', label: 'Impurity Standards' });
    }
    if (hasFeatured) {
      list.push({ id: 'featured', label: 'Featured' });
    }
    return list;
  }, [products.length, hasImpurityRecords, hasFeatured]);

  const apiGroups = useMemo(() => {
    const counts = new Map<string, number>();
    products.forEach((product) => {
      const name = product.apiName.trim();
      if (!name || name === 'Uncategorized') return;
      counts.set(name, (counts.get(name) ?? 0) + 1);
    });
    return [...counts.entries()]
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([name, count]) => ({ name, count }));
  }, [products]);

  const filteredProducts = useMemo(() => {
    const trimmed = searchQuery.trim();
    return products.filter((product) => {
      if (selectedCategory === 'featured' && !product.isFeatured) return false;
      if (selectedCategory === 'impurities' && !isValidField(product.impurityName)) {
        return false;
      }
      if (selectedApi !== 'all' && product.apiName.trim() !== selectedApi) {
        return false;
      }
      if (trimmed && !productMatchesSearch(product, trimmed)) {
        return false;
      }
      return true;
    });
  }, [products, selectedCategory, selectedApi, searchQuery]);

  const displayedProducts = useMemo(
    () => filteredProducts.slice(0, 8),
    [filteredProducts]
  );

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      navigate('/catalog');
      return;
    }

    const exactMatch = findBestProductMatch(products, trimmed);
    const catalogPath = `/catalog?search=${encodeURIComponent(trimmed)}`;
    if (exactMatch) {
      navigate(`/catalog/${exactMatch.id}`, { state: { catalogPath } });
    } else {
      navigate(catalogPath);
    }
  }

  return (
    <section
      aria-labelledby="portfolio-heading"
      className="py-24 sm:py-32 bg-white border-b border-slate-200"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="grid lg:grid-cols-12 gap-8 items-end pb-12 border-b border-slate-200"
        >
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#0b3a91] mb-4">
              Product Portfolio
            </p>
            <h2
              id="portfolio-heading"
              className="font-heading font-bold text-3xl sm:text-4xl lg:text-[42px] text-[#081633] tracking-tight leading-[1.12]"
            >
              Explore Our Product Portfolio
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-lg">
              Discover pharmaceutical products and solutions through an organised product portfolio.
            </p>
          </div>

          <div className="lg:col-span-6">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center border border-slate-300 rounded-[4px] bg-white focus-within:border-[#0b3a91] transition-colors"
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  hasCasData
                    ? 'Search by product name, API, CAT NO, or CAS number'
                    : 'Search by product name, parent API, or CAT NO'
                }
                aria-label="Search pharmaceutical product portfolio"
                className="w-full bg-transparent px-4 py-3 text-sm text-[#081633] placeholder:text-slate-400 outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="px-3 text-xs font-mono text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                type="submit"
                className="px-5 py-3 bg-[#081633] hover:bg-[#0b3a91] text-white font-heading text-xs font-semibold tracking-wider uppercase transition-colors shrink-0 cursor-pointer rounded-r-[3px] active:scale-[0.98]"
              >
                Search
              </button>
            </form>
          </div>
        </motion.div>

        {isLoading && (
          <div className="py-12 font-mono text-xs text-slate-500">
            Loading product catalogue...
          </div>
        )}

        {/* Live Data Catalogue Table */}
        {!isLoading && !loadError && products.length > 0 && (
          <div className="pt-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex flex-wrap items-center gap-4">
                {availableCategories.map((cat) => {
                  const active = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`pb-1.5 text-xs font-heading font-semibold border-b-2 transition-colors cursor-pointer ${
                        active
                          ? 'border-[#0b3a91] text-[#081633]'
                          : 'border-transparent text-slate-500 hover:text-[#081633]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              {apiGroups.length > 0 && (
                <select
                  aria-label="Filter by Parent API"
                  value={selectedApi}
                  onChange={(e) => setSelectedApi(e.target.value)}
                  className="border border-slate-300 rounded-[4px] bg-white px-3 py-1.5 text-xs font-mono text-[#081633] outline-none focus:border-[#0b3a91]"
                >
                  <option value="all">All APIs ({apiGroups.length})</option>
                  {apiGroups.map((group) => (
                    <option key={group.name} value={group.name}>
                      {group.name} ({group.count})
                    </option>
                  ))}
                </select>
              )}
            </div>

            {displayedProducts.length > 0 ? (
              <div className="border-t border-slate-200 overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                      <th className="py-3 pr-4 font-medium">CAT NO</th>
                      <th className="py-3 px-4 font-medium">Product / Impurity</th>
                      <th className="py-3 px-4 font-medium">Parent API</th>
                      {hasCasData && <th className="py-3 px-4 font-medium">CAS No</th>}
                      <th className="py-3 pl-4 font-medium text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {displayedProducts.map((product) => {
                      const enquiryParams = new URLSearchParams({
                        apiName: product.apiName,
                        impurityName: product.impurityName,
                        catNo: product.catNo,
                        ...(isValidField(product.casNo) ? { casNo: product.casNo } : {}),
                      }).toString();

                      return (
                        <tr key={product.id} className="hover:bg-slate-50/70 transition-colors">
                          <td className="py-3.5 pr-4 font-mono text-xs text-[#0b3a91] whitespace-nowrap">
                            {product.catNo}
                          </td>
                          <td className="py-3.5 px-4 font-medium text-[#081633]">
                            {product.impurityName}
                          </td>
                          <td className="py-3.5 px-4 text-slate-600">{product.apiName}</td>
                          {hasCasData && (
                            <td className="py-3.5 px-4 font-mono text-xs text-slate-600 whitespace-nowrap">
                              {product.casNo}
                            </td>
                          )}
                          <td className="py-3.5 pl-4 text-right whitespace-nowrap space-x-4 text-xs">
                            <Link
                              to={`/catalog/${product.id}`}
                              state={{
                                catalogPath: searchQuery.trim()
                                  ? `/catalog?search=${encodeURIComponent(searchQuery.trim())}`
                                  : '/catalog',
                              }}
                              className="font-semibold text-[#0b3a91] hover:text-[#0ea5e9]"
                            >
                              Details
                            </Link>
                            <Link
                              to={`/contact?${enquiryParams}`}
                              className="text-slate-600 hover:text-[#081633]"
                            >
                              Enquire
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="py-10 border-t border-b border-slate-200 font-mono text-xs text-slate-500">
                No products matched your query.
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-xs text-slate-500">
                {displayedProducts.length} of {filteredProducts.length} records
              </span>
              <div className="flex items-center gap-4">
                <Link
                  to={
                    searchQuery.trim()
                      ? `/catalog?search=${encodeURIComponent(searchQuery.trim())}`
                      : '/catalog'
                  }
                  className="px-5 py-2.5 rounded-[4px] bg-[#081633] hover:bg-[#0b3a91] text-white font-heading text-xs font-semibold tracking-wider uppercase transition-colors active:scale-[0.98]"
                >
                  View Full Catalogue
                </Link>
                <Link
                  to="/contact"
                  className="text-xs font-heading font-semibold uppercase tracking-wider text-[#081633] hover:text-[#0b3a91]"
                >
                  Request an Enquiry
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Organised Portfolio Index Fallback (when live records are unavailable) */}
        {!isLoading && (products.length === 0 || Boolean(loadError)) && (
          <div className="pt-6">
            <div className="divide-y divide-slate-200 border-b border-slate-200">
              {PORTFOLIO_CATEGORIES.map((item) => (
                <Link
                  key={item.code}
                  to={item.to}
                  className="group py-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 hover:bg-slate-50/50 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                    <span className="font-mono text-xs text-slate-400">{item.code}</span>
                    <h3 className="font-heading font-semibold text-lg text-[#081633] group-hover:text-[#0b3a91] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-6 pl-0 sm:pl-4">
                    <span className="text-sm text-slate-500">{item.detail}</span>
                    <span className="font-mono text-xs text-[#0b3a91] shrink-0">
                      Explore &rarr;
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/catalog"
                className="px-6 py-3 rounded-[4px] bg-[#081633] hover:bg-[#0b3a91] text-white font-heading text-xs font-semibold tracking-wider uppercase transition-colors active:scale-[0.98]"
              >
                View Full Catalogue
              </Link>
              <Link
                to="/contact"
                className="px-6 py-3 rounded-[4px] border border-slate-300 hover:border-[#081633] text-[#081633] font-heading text-xs font-semibold tracking-wider uppercase transition-colors"
              >
                Request an Enquiry
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
