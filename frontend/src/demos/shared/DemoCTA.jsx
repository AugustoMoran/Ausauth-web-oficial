import React from 'react';
import { motion } from 'framer-motion';
import { useDemoTheme } from '../context/DemoThemeContext';
import { getWhatsAppLink } from '../config/demoConfig';
import { trackDemoCtaClick } from '../../utils/analytics';

const DemoCTA = () => {
  const { theme, demoId } = useDemoTheme();

  const handleClick = () => {
    trackDemoCtaClick(demoId, theme.rubro);
  };

  return (
    <motion.a
      href={getWhatsAppLink(theme)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3 rounded-full text-sm font-bold text-white shadow-2xl transition-shadow hover:shadow-[0_0_30px_var(--demo-primary)]"
      style={{ background: `linear-gradient(135deg, var(--demo-primary), var(--demo-secondary))` }}
    >
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15v-4H7l5-9v4h4l-5 9z"/>
      </svg>
      Quiero una web como esta
    </motion.a>
  );
};

export default DemoCTA;
