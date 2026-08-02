import React from 'react';
import { motion } from 'framer-motion';
import DemoButton from './DemoButton';

const DemoCTASection = ({ title, description, cta, ctaSecondary }) => (
  <section className="py-16 sm:py-24">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-3xl p-8 sm:p-12 relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, var(--demo-primary), var(--demo-secondary))` }}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white blur-3xl" />
        </div>
        <div className="relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">{title}</h2>
          {description && <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">{description}</p>}
          <div className="flex flex-wrap gap-4 justify-center">
            {cta && (
              <DemoButton href={cta.href} onClick={cta.onClick} className="!bg-white !text-gray-900">
                {cta.label}
              </DemoButton>
            )}
            {ctaSecondary && (
              <DemoButton variant="outline" href={ctaSecondary.href} className="!border-white !text-white">
                {ctaSecondary.label}
              </DemoButton>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default DemoCTASection;
