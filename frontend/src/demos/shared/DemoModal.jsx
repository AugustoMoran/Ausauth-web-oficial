import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const DemoModal = ({ isOpen, onClose, title, children, size = 'md' }) => {
  const sizes = { sm: 'max-w-md', md: 'max-w-lg', lg: 'max-w-2xl', xl: 'max-w-4xl' };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full ${sizes[size]} rounded-2xl p-6 shadow-2xl`}
            style={{ background: 'var(--demo-bg-card)', border: '1px solid var(--demo-border)' }}
          >
            <div className="flex items-center justify-between mb-4">
              {title && <h3 className="text-xl font-bold" style={{ color: 'var(--demo-text)' }}>{title}</h3>}
              <button onClick={onClose} className="p-1 rounded-lg hover:opacity-70" style={{ color: 'var(--demo-text-muted)' }}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DemoModal;
