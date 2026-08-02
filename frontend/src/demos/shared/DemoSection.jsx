import React from 'react';
import { motion } from 'framer-motion';

const DemoSection = ({
  id,
  title,
  subtitle,
  description,
  children,
  className = '',
  centered = true,
}) => (
  <section id={id} className={`py-16 sm:py-24 ${className}`} style={{ background: 'var(--demo-bg)' }}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {(title || subtitle) && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`mb-12 ${centered ? 'text-center' : ''}`}
        >
          {subtitle && (
            <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: 'var(--demo-primary)' }}>
              {subtitle}
            </span>
          )}
          {title && (
            <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-4" style={{ color: 'var(--demo-text)' }}>
              {title}
            </h2>
          )}
          {description && (
            <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--demo-text-muted)' }}>
              {description}
            </p>
          )}
        </motion.div>
      )}
      {children}
    </div>
  </section>
);

export default DemoSection;
