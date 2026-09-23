import { motion } from 'motion/react';
import { IconShield, IconReactor, IconMicroscope, IconGlobe, IconCoin, IconTruck } from './icons/SciIcons';

export function Features() {
  return (
    <section className="py-24 relative overflow-hidden brand-navy-gradient">
      {/* Molecular grid + soft glows, all in brand blues */}
      <div className="absolute inset-0 z-0 molecule-grid-dark" />
      <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full bg-blue-500/20 blur-3xl z-0" />
      <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-96 h-96 rounded-full bg-cyan-400/10 blur-3xl z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-eyebrow eyebrow-light justify-center mb-4"
          >
            Why Choose Litha
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-heading font-bold text-white leading-tight"
          >
            Uncompromising Standards. <br className="hidden sm:block" />Global Delivery.
          </motion.h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              whileHover={{ y: -6 }}
              className="group relative p-8 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm hover:border-cyan-300/30 hover:bg-white/[0.07] transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-white/5 group-hover:medical-gradient border border-white/10 flex items-center justify-center text-cyan-300 group-hover:text-white transition-all duration-300 mb-6">
                {feature.icon}
              </div>
              <h4 className="text-xl font-heading font-bold text-white mb-3">
                {feature.title}
              </h4>
              <p className="text-slate-400 font-medium leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const features = [
  {
    title: "Quality Excellence",
    description: "Strict quality control systems ensuring every batch meets international pharmacopoeial standards.",
    icon: <IconShield size={26} />
  },
  {
    title: "Advanced Manufacturing",
    description: "Modern cGMP-compliant production facilities equipped with state-of-the-art reactor capacities.",
    icon: <IconReactor size={26} />
  },
  {
    title: "Research Driven",
    description: "Continuous innovation, process optimization, and complex new product development.",
    icon: <IconMicroscope size={26} />
  },
  {
    title: "Global Standards",
    description: "Adherence to highest international regulatory compliance and documentation practices.",
    icon: <IconGlobe size={26} />
  },
  {
    title: "Cost Efficiency",
    description: "Optimized commercial scale-up delivering affordability without compromising on quality.",
    icon: <IconCoin size={26} />
  },
  {
    title: "Reliable Delivery",
    description: "Consistent, safe, and timely supply chain management for our global partners.",
    icon: <IconTruck size={26} />
  }
];
