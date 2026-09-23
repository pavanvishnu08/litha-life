import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductRecord } from '../data/productCatalog';
import { getFeaturedProducts, getProductsByCatNos } from '../services/products';
import { IconImpurities } from './icons/SciIcons';

type FeaturedProductsProps = {
  catNos?: string[];
};

export function FeaturedProducts({ catNos }: FeaturedProductsProps) {
  const [featuredProducts, setFeaturedProducts] = useState<ProductRecord[]>([]);

  useEffect(() => {
    let isActive = true;

    const loader = async () => {
      if (catNos && catNos.length > 0) {
        return await getProductsByCatNos(catNos);
      }
      return await getFeaturedProducts();
    };

    loader().then(records => {
      if (isActive) {
        setFeaturedProducts(records);
      }
    });

    return () => {
      isActive = false;
    };
  }, [catNos]);

  return (
    <section className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="section-eyebrow mb-2">Reference Standards &amp; Intermediates</div>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#081633] tracking-tight">
              Featured Impurity Standards &amp; Intermediates.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              High-purity reference materials supplied with comprehensive analytical documentation for method validation, stability testing, and regulatory filings.
            </p>
          </div>
          <Link
            to="/catalog"
            className="inline-flex items-center gap-2 rounded border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-blue-700 hover:border-blue-700 hover:bg-blue-50 transition-colors whitespace-nowrap"
          >
            Explore Complete Catalog (500+)
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Technical Monograph Grid */}
        {featuredProducts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {featuredProducts.slice(0, 6).map((product) => {
              const hasImage = /^https?:\/\//i.test(String(product.structure)) || String(product.structure).startsWith('/');

              return (
                <div
                  key={product.slNo}
                  className="bg-white border border-slate-200 rounded-lg shadow-sm hover:border-blue-600 transition-all flex flex-col overflow-hidden"
                >
                  {/* Monograph Top Bar */}
                  <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200 flex items-center justify-between text-xs font-mono">
                    <span className="font-bold text-blue-800">
                      CAT: {product.catNo}
                    </span>
                    <span className="text-slate-500">
                      CAS: {product.casNo || 'N/A'}
                    </span>
                  </div>

                  {/* Chemical Structure Viewer Area */}
                  <div className="h-44 bg-white border-b border-slate-100 flex items-center justify-center p-4 relative">
                    {hasImage ? (
                      <img
                        src={product.structure}
                        alt={product.impurityName || product.apiName}
                        loading="lazy"
                        decoding="async"
                        className="max-h-full max-w-full object-contain"
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-2 text-slate-400">
                        <IconImpurities size={32} className="text-slate-300" />
                        <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                          Structure On Request
                        </span>
                      </div>
                    )}
                    <span className="absolute top-2 right-2 text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                      \u2265 98% HPLC
                    </span>
                  </div>

                  {/* Chemical Details */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-[11px] font-mono uppercase tracking-wider text-blue-700 font-bold mb-1">
                        Parent API: {product.apiName}
                      </div>
                      <h3 className="font-heading font-bold text-base text-slate-900 leading-snug line-clamp-2 mb-3">
                        {product.impurityName || product.apiName}
                      </h3>

                      {/* Monograph Specification Rows */}
                      <div className="border-t border-slate-100 divide-y divide-slate-100 text-xs font-mono">
                        <div className="py-1.5 flex justify-between">
                          <span className="text-slate-400">Mol. Formula:</span>
                          <span className="text-slate-800 font-medium">{product.molecularFormula || 'N/A'}</span>
                        </div>
                        <div className="py-1.5 flex justify-between">
                          <span className="text-slate-400">Mol. Weight:</span>
                          <span className="text-slate-800 font-medium">{product.molecularWeight || 'N/A'}</span>
                        </div>
                        <div className="py-1.5 flex justify-between">
                          <span className="text-slate-400">Inventory Status:</span>
                          <span className="text-emerald-700 font-semibold">{product.inventoryStatus || 'In Stock'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <Link
                        to={`/catalog/${product.id}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-900"
                      >
                        View Full Monograph
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        to={`/contact?apiName=${encodeURIComponent(product.apiName)}&catNo=${encodeURIComponent(product.catNo)}`}
                        className="inline-flex items-center rounded bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                      >
                        Request Quote
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
