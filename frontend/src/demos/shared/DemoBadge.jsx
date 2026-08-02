import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const DemoBadge = () => (
  <motion.div
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
    className="fixed top-0 left-0 right-0 z-[60] flex items-center justify-center gap-3 py-1.5 px-4 flex-wrap"
    style={{ background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
  >
    <p className="text-[11px] text-gray-400 text-center leading-tight">
      Demo interactiva por <span className="text-white font-semibold">AusAuth</span>
    </p>
    <span className="text-gray-600 hidden sm:inline">|</span>
    <Link to="/demos" className="text-[11px] font-semibold text-gray-300 hover:text-white transition-colors">
      Todas las demos
    </Link>
    <span className="text-gray-600 hidden sm:inline">|</span>
    <Link to="/" className="text-[11px] font-semibold text-primary-400 hover:text-primary-300 transition-colors">
      ← Volver a AusAuth
    </Link>
  </motion.div>
);

export default DemoBadge;
