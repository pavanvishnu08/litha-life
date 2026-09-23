import { useEffect, useState } from 'react';
import { ArrowLeft, Minus, Plus, X } from 'lucide-react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ProductRecord, productFieldLabels } from '../data/productCatalog';
import { supabaseConfigMessage } from '../lib/supabase';
import { loadProductById } from '../services/products';
import { IconImpurities } from '../components/icons/SciIcons';

const detailRows: Array<keyof ProductRecord> = [
  'apiName',
  'impurityName',
  'catNo',
  'casNo',
  'iupac',
  'molecularFormula',
  'molecularWeight',
  'storage',
  'inventoryStatus',
  'synonyms',
];

function hasStructureImage(structure: string) {
  return /^https?:\/\//i.test(structure) || structure.startsWith('/');
}

export function ProductDetailPage() {
  const { productId } = useParams();
  const location = useLocation();
  const backPath = (location.state as { catalogPath?: string } | null)?.catalogPath ?? '/catalog';
  const [product, setProduct] = useState<ProductRecord | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    let isActive = true;

    if (!productId) {
      setIsLoading(false);
      return;
    }

    loadProductById(productId).then(result => {
      if (isActive) {
        setProduct(result.data);
        setLoadError(result.error);
        setIsLoading(false);
      }
    });

    return () => {
      isActive = false;
    };
  }, [productId]);

  const hasImage = product ? hasStructureImage(product.structure) : false;

  function buildMailToLink(p: ProductRecord) {
    const subject = `[RFQ] Reference Standard: ${p.apiName} - ${p.impurityName} (CAT: ${p.catNo})`;
    const productUrl = typeof window !== 'undefined' ? `${window.location.origin}/catalog/${p.id}` : '';
    const bodyLines = [
      'Hello Litha Life Sciences Commercial Team,',
      '',
      'I would like to request a formal quotation / availability for the following impurity reference standard:',
      `Parent API: ${p.apiName}`,
      `Impurity Name: ${p.impurityName}`,
      `CAT NO: ${p.catNo}`,
      `CAS No: ${p.casNo}`,
      `IUPAC Name: ${p.iupac}`,
      `Molecular Formula: ${p.molecularFormula}`,
      `Molecular Weight: ${p.molecularWeight}`,
      `Storage Requirement: ${p.storage}`,
      `Inventory Status: ${p.inventoryStatus}`,
      '',
      'Required Quantity: ',
      'Shipping Destination / Country: ',
      `Product URL: ${productUrl}`,
      '',
      'Regards,'
    ];

    return `mailto:info@lithalife.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  }

  return (
    <section className="py-16 md:py-20 bg-slate-50 border-y border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <Link to={backPath} className="mb-6 inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-blue-700 hover:text-blue-900">
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to product catalog
        </Link>

        {isLoading && (
          <div className="rounded border border-slate-200 bg-white p-12 text-center text-slate-500 font-mono text-sm">
            Loading chemical monograph...
          </div>
        )}

        {!isLoading && loadError && (
          <div className="rounded border border-red-200 bg-red-50 p-8 text-center text-red-900 font-mono text-xs">
            <p className="font-bold">Product data could not be retrieved:</p>
            <p className="mt-1">{loadError}</p>
          </div>
        )}

        {!isLoading && !loadError && !product && supabaseConfigMessage && (
          <div className="rounded border border-amber-200 bg-amber-50 p-8 text-center text-amber-900 font-mono text-xs">
            <p className="font-bold">Catalog Connection Pending:</p>
            <p className="mt-1">{supabaseConfigMessage}</p>
          </div>
        )}

        {!isLoading && !loadError && !product && !supabaseConfigMessage && (
          <div className="rounded border border-slate-200 bg-white p-12 text-center text-slate-500 font-mono text-xs">
            Product record not found in repository.
          </div>
        )}

        {!isLoading && product && (
          <>
            {/* Header Monograph Summary */}
            <div className="mb-8 border-b border-slate-200 pb-6">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-blue-800 bg-blue-50 px-2.5 py-1 rounded border border-blue-200">
                  CAT NO: {product.catNo}
                </span>
                <span className="font-mono text-xs text-slate-500">
                  CAS: {product.casNo || 'N/A'}
                </span>
                <span className="font-mono text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-bold ml-auto">
                  \u2265 98.0% HPLC Monograph
                </span>
              </div>

              <div className="section-eyebrow text-[11px] mb-1">Parent API: {product.apiName}</div>
              <h1 className="text-2xl sm:text-4xl font-heading font-extrabold text-[#081633] tracking-tight leading-snug">
                {product.impurityName}
              </h1>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={buildMailToLink(product)}
                  className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded text-xs font-mono font-bold uppercase tracking-wider transition-colors shadow-sm"
                >
                  Request Formal Quote
                </a>
                <Link
                  to={`/contact?apiName=${encodeURIComponent(product.apiName)}&impurityName=${encodeURIComponent(product.impurityName)}&catNo=${encodeURIComponent(product.catNo)}&casNo=${encodeURIComponent(product.casNo)}&iupac=${encodeURIComponent(product.iupac)}&mf=${encodeURIComponent(product.molecularFormula)}&mw=${encodeURIComponent(product.molecularWeight)}&storage=${encodeURIComponent(product.storage)}&status=${encodeURIComponent(product.inventoryStatus)}`}
                  className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-800 px-5 py-3 rounded text-xs font-mono font-bold uppercase tracking-wider border border-slate-300 transition-colors"
                >
                  Technical Inquiry
                </Link>
              </div>
            </div>

            {/* Split: Structure Viewer + Detailed Specifications Table */}
            <div className="grid gap-8 lg:grid-cols-[400px_1fr] items-start">
              {/* Structure Box */}
              <div className="bg-white border border-slate-200 rounded shadow-sm overflow-hidden">
                <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200 font-mono text-xs text-slate-500 flex justify-between">
                  <span>Chemical Structure</span>
                  <span className="text-slate-400">2D Molecular Graph</span>
                </div>
                <button
                  type="button"
                  disabled={!hasImage}
                  onClick={() => {
                    setZoom(1);
                    setIsZoomOpen(true);
                  }}
                  className="aspect-square w-full bg-white flex items-center justify-center overflow-hidden p-6 disabled:cursor-default"
                  aria-label="Open structure image"
                >
                  {hasImage ? (
                    <img
                      src={product.structure}
                      alt={product.impurityName}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-slate-400">
                      <IconImpurities size={36} className="text-slate-300" />
                      <span className="font-mono text-xs uppercase tracking-wider text-slate-400">Structure On Request</span>
                    </div>
                  )}
                </button>
                {hasImage && (
                  <div className="p-2 border-t border-slate-100 bg-slate-50 text-center">
                    <span className="font-mono text-[11px] text-blue-700 hover:underline">Click to enlarge structure</span>
                  </div>
                )}
              </div>

              {/* Data Specifications Table */}
              <div className="border border-slate-200 rounded bg-white shadow-sm overflow-hidden">
                <div className="bg-slate-50 px-5 py-3 border-b border-slate-200 font-mono text-xs font-bold uppercase tracking-wider text-slate-700">
                  Chemical &amp; Analytical Specifications
                </div>
                <div className="divide-y divide-slate-100 text-xs font-mono">
                  {detailRows.map(row => {
                    const val = product[row];
                    if (!val && row === 'synonyms') return null;
                    return (
                      <div key={row} className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                        <span className="text-slate-500 font-medium sm:w-48 shrink-0">
                          {productFieldLabels[row]}:
                        </span>
                        <span className="text-slate-900 font-semibold text-left sm:text-right flex-1 break-words">
                          {val || 'N/A'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Structure Modal Viewer */}
            {isZoomOpen && hasImage && (
              <div className="fixed inset-0 z-50 bg-[#061024]/80 backdrop-blur-sm p-4 md:p-8 flex items-center justify-center">
                <div className="w-full max-w-3xl rounded bg-white border border-slate-300 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                  <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 bg-slate-50">
                    <div className="min-w-0 font-mono text-xs">
                      <p className="truncate font-bold text-slate-900">{product.impurityName}</p>
                      <p className="text-slate-500">CAT NO: {product.catNo}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setZoom(value => Math.max(0.5, value - 0.25))}
                        className="h-8 w-8 inline-flex items-center justify-center rounded border border-slate-300 text-slate-700 hover:bg-white"
                        aria-label="Zoom out"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-12 text-center font-mono text-xs font-bold text-slate-700">{Math.round(zoom * 100)}%</span>
                      <button
                        type="button"
                        onClick={() => setZoom(value => Math.min(3, value + 0.25))}
                        className="h-8 w-8 inline-flex items-center justify-center rounded border border-slate-300 text-slate-700 hover:bg-white"
                        aria-label="Zoom in"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsZoomOpen(false)}
                        className="h-8 w-8 inline-flex items-center justify-center rounded bg-slate-900 text-white hover:bg-slate-800 ml-2"
                        aria-label="Close image preview"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="p-8 overflow-auto bg-white flex items-center justify-center flex-1">
                    <img
                      src={product.structure}
                      alt={product.impurityName}
                      loading="lazy"
                      decoding="async"
                      className="max-h-[60vh] max-w-full object-contain transition-transform duration-150"
                      style={{ transform: `scale(${zoom})` }}
                    />
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
