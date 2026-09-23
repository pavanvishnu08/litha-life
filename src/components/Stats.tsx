export function Stats() {
  const credentials = [
    {
      metric: "500+",
      label: "Intermediates & Impurity Standards",
      detail: "Readily available in stock with characterized spectral fingerprints"
    },
    {
      metric: "\u2265 98.0%",
      label: "Guaranteed Chemical Purity",
      detail: "Validated by HPLC, 1H-NMR, Mass Spectrometry, and TGA/KF"
    },
    {
      metric: "100+",
      label: "Global Pharmaceutical Partners",
      detail: "Supplying domestic innovators and multinational generic manufacturers"
    },
    {
      metric: "cGMP",
      label: "Aligned Quality System",
      detail: "Complete batch documentation, COA, and regulatory filing support"
    },
  ];

  return (
    <section className="bg-white border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
          {credentials.map((item, index) => (
            <div key={index} className="py-8 px-6 lg:px-8 flex flex-col justify-between">
              <div>
                <div className="font-heading text-3xl sm:text-4xl font-extrabold text-[#081633] tracking-tight mb-1">
                  {item.metric}
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-2">
                  {item.label}
                </div>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed font-normal">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
