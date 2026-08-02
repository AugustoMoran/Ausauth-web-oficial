import React from 'react';
import { motion } from 'framer-motion';

const DemoBadge = () => (
  <motion.div
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
    className="fixed top-0 left-0 right-0 z-[60] flex items-center justify-center py-1.5 px-4"
    style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
  >
    <p className="text-[11px] text-gray-400 text-center leading-tight">
      Esta es una demostración interactiva desarrollada por{' '}
      <span className="text-white font-semibold">AusAuth</span>.
    </p>
  </motion.div>
);

export default DemoBadge;
