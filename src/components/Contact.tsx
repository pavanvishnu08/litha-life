import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useMemo } from 'react';
import { IconAPI, IconQuality, IconTurnaround } from './icons/SciIcons';

export function Contact() {
  const { search } = useLocation();

  const prefillMessage = useMemo(() => {
    const params = new URLSearchParams(search);
    const apiName = params.get('apiName');
    const impurityName = params.get('impurityName');
    const catNo = params.get('catNo');
    const casNo = params.get('casNo');
    const iupac = params.get('iupac');
    const mf = params.get('mf');
    const mw = params.get('mw');
    const storage = params.get('storage');
    const status = params.get('status');

    if (!apiName && !impurityName && !catNo) return '';

    const lines = [
      'Hello Litha Life Sciences Team,',
      '',
      'I would like to request a formal quotation / technical specification for the following compound:',
      apiName ? `Parent API: ${apiName}` : '',
      impurityName ? `Impurity Name: ${impurityName}` : '',
      catNo ? `CAT NO: ${catNo}` : '',
      casNo ? `CAS No: ${casNo}` : '',
      iupac ? `IUPAC: ${iupac}` : '',
      mf ? `Formula: ${mf}` : '',
      mw ? `Mol. Wt.: ${mw}` : '',
      storage ? `Storage: ${storage}` : '',
      status ? `Status: ${status}` : '',
      '',
      'Required Quantity (e.g. 50mg, 100mg, 1g, 100g, or Bulk): ',
      'Delivery Destination / Port: ',
      '',
      'Regards,'
    ];

    return lines.filter(Boolean).join('\n');
  }, [search]);

  return (
    <div className="flex flex-col bg-white">
      {/* Corporate Editorial Header */}
      <section className="pt-28 pb-16 relative bg-[#061024] text-white border-b border-slate-800 overflow-hidden">
        <div className="absolute inset-0 tech-grid-dark opacity-40 pointer-events-none" />
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl">
            <div className="section-eyebrow eyebrow-light mb-3">
              Commercial &amp; Technical Inquiries
            </div>
            <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-white tracking-tight leading-[1.1]">
              Partner With Us.
            </h1>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              Connect with our synthesis chemists, analytical QA team, and commercial directors for product quotations, custom synthesis feasibility, or facility audit arrangements.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Direct Contact & Facility Details */}
            <div className="lg:col-span-5 space-y-6">
              {/* Plant & Corporate Office Card */}
              <div className="bg-white border border-slate-200 rounded p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded border border-blue-200 bg-blue-50 text-blue-700 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-base text-slate-900 mb-1">
                      Registered Office &amp; Facility
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      #Block A-205, Pagadala Pride, <br />
                      Bachupally (V), Medchal-Malkajigiri,<br />
                      Telangana, India &ndash; 500090
                    </p>
                    <div className="mt-3 pt-3 border-t border-slate-100 text-[11px] font-mono text-slate-500">
                      Operating Hours: Mon &ndash; Sat, 09:00 &ndash; 18:00 IST
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct Communications */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-white border border-slate-200 rounded p-5 shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-blue-700 mb-2">
                    <Mail className="w-4 h-4" /> Email Inquiries
                  </div>
                  <a
                    href="mailto:info@lithalife.com"
                    className="text-xs sm:text-sm font-semibold text-slate-900 hover:text-blue-700 block transition-colors"
                  >
                    info@lithalife.com
                  </a>
                  <span className="text-[11px] text-slate-500 block mt-1">24h response guarantee</span>
                </div>

                <div className="bg-white border border-slate-200 rounded p-5 shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-blue-700 mb-2">
                    <Phone className="w-4 h-4" /> Direct Telephone
                  </div>
                  <a
                    href="tel:+918790545679"
                    className="text-xs sm:text-sm font-mono font-semibold text-slate-900 hover:text-blue-700 block transition-colors"
                  >
                    +91 8790545679
                  </a>
                  <span className="text-[11px] text-slate-500 block mt-1">Technical desk direct</span>
                </div>
              </div>

              {/* Verified Commitment Strip */}
              <div className="bg-white border border-slate-200 rounded p-5 shadow-sm space-y-2.5 text-xs">
                <div className="flex items-center gap-2 text-slate-700">
                  <IconQuality size={16} className="text-blue-700 shrink-0" />
                  <span className="font-medium">Every shipment certified with complete COA &amp; NMR/MS</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <IconTurnaround size={16} className="text-blue-700 shrink-0" />
                  <span className="font-medium">Stock catalog items dispatched within 24&ndash;48 hours</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <IconAPI size={16} className="text-blue-700 shrink-0" />
                  <span className="font-medium">Non-infringing routes &amp; strict confidentiality (NDA)</span>
                </div>
              </div>

              {/* Location Map Frame */}
              <div className="rounded overflow-hidden border border-slate-200 h-56 shadow-sm">
                <iframe
                  title="Litha Life Sciences Facility Location"
                  src="https://www.google.com/maps?q=Bachupally,+Medchal-Malkajigiri,+Telangana&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Right Column: Formal Enterprise Inquiry Form */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-8 shadow-sm">
              <div className="border-b border-slate-200 pb-4 mb-6">
                <h3 className="font-heading font-bold text-xl text-slate-900">
                  Submit Request for Quotation (RFQ)
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Complete the technical details below for quotation, lead-time estimate, or synthesis feasibility.
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.currentTarget as HTMLFormElement;
                  const fd = new FormData(form);
                  const name = (fd.get('name') || '').toString();
                  const company = (fd.get('company') || '').toString();
                  const email = (fd.get('email') || '').toString();
                  const phone = (fd.get('phone') || '').toString();
                  const inquiryType = (fd.get('inquiryType') || '').toString();
                  const message = (fd.get('message') || '').toString();

                  const subject = `[RFQ / Inquiry] ${inquiryType || 'Chemical Inquiry'} from ${name || 'Prospective Partner'}`;
                  const bodyLines = [
                    `Contact Name: ${name}`,
                    company ? `Company / Institution: ${company}` : '',
                    `Email: ${email}`,
                    phone ? `Phone: ${phone}` : '',
                    inquiryType ? `Inquiry Category: ${inquiryType}` : '',
                    '',
                    'Requirements & Specifications:',
                    message
                  ].filter(Boolean);

                  const mailto = `mailto:info@lithalife.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
                  window.location.href = mailto;
                }}
                className="space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-bold mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      required
                      name="name"
                      type="text"
                      placeholder="e.g. Dr. Jane Doe"
                      className="w-full bg-slate-50 border border-slate-200 rounded px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white transition-all font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-bold mb-1.5">
                      Company / Organization *
                    </label>
                    <input
                      required
                      name="company"
                      type="text"
                      placeholder="e.g. Acme Pharmaceuticals"
                      className="w-full bg-slate-50 border border-slate-200 rounded px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white transition-all font-sans"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-bold mb-1.5">
                      Corporate Email *
                    </label>
                    <input
                      required
                      name="email"
                      type="email"
                      placeholder="name@company.com"
                      className="w-full bg-slate-50 border border-slate-200 rounded px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white transition-all font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-bold mb-1.5">
                      Phone Number
                    </label>
                    <input
                      name="phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-slate-50 border border-slate-200 rounded px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white transition-all font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-bold mb-1.5">
                    Inquiry Category
                  </label>
                  <select
                    name="inquiryType"
                    className="w-full bg-slate-50 border border-slate-200 rounded px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white transition-all font-sans"
                  >
                    <option value="Impurity Standard Quotation">Impurity Reference Standard Purchase</option>
                    <option value="Commercial API Supply">Commercial API &amp; Intermediate Supply</option>
                    <option value="CRO Synthesis Development">CRO: Route Chemistry &amp; Process Development</option>
                    <option value="CDMO Scale-Up Manufacturing">CDMO: Pilot &amp; Commercial Scale-Up</option>
                    <option value="Quality Audit & Regulatory">Facility Audit / Regulatory Dossier Request</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-bold mb-1.5">
                    Chemical Specification / Project Scope *
                  </label>
                  <textarea
                    required
                    rows={6}
                    name="message"
                    defaultValue={prefillMessage}
                    placeholder="Specify target molecule, CAS No, CAT NO, desired purity, quantity required, and delivery timeline..."
                    className="w-full bg-slate-50 border border-slate-200 rounded px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white transition-all font-mono resize-none leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded bg-blue-700 text-white font-mono text-xs font-bold uppercase tracking-wider py-3.5 hover:bg-blue-800 transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <Send className="w-3.5 h-3.5" /> Submit Formal Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
