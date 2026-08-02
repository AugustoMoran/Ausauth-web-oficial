import React from 'react';
import { motion } from 'framer-motion';
import DemoButton from './DemoButton';

const DemoHero = ({
  title,
  subtitle,
  description,
  image,
  cta,
  ctaSecondary,
  overlay = true,
  height = 'min-h-[85vh]',
  align = 'center',
}) => {
  const alignClass = align === 'left' ? 'text-left items-start' : 'text-center items-center';

  return (
    <section className={`relative ${height} flex items-center overflow-hidden`}>
      {image && (
        <div className="absolute inset-0">
          <img src={image} alt="" className="w-full h-full object-cover" loading="eager" />
          {overlay && <div className="absolute inset-0 bg-black/60" />}
        </div>
      )}
      {!image && (
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, var(--demo-bg) 0%, var(--demo-primary-dark) 100%)` }} />
      )}

      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl" style={{ background: 'var(--demo-primary)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full blur-3xl" style={{ background: 'var(--demo-secondary)' }} />
      </div>

      <div className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col ${alignClass}`}>
        {subtitle && (
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-semibold uppercase tracking-widest mb-4"
            style={{ color: 'var(--demo-primary)' }}
          >
            {subtitle}
          </motion.span>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-7xl font-black leading-tight mb-6"
          style={{ color: image ? '#fff' : 'var(--demo-text)' }}
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg sm:text-xl max-w-2xl mb-8"
            style={{ color: image ? 'rgba(255,255,255,0.8)' : 'var(--demo-text-muted)' }}
          >
            {description}
          </motion.p>
        )}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap gap-4"
        >
          {cta && <DemoButton href={cta.href} onClick={cta.onClick} size="lg">{cta.label}</DemoButton>}
          {ctaSecondary && <DemoButton variant="outline" href={ctaSecondary.href} onClick={ctaSecondary.onClick} size="lg">{ctaSecondary.label}</DemoButton>}
        </motion.div>
      </div>
    </section>
  );
};

export default DemoHero;
