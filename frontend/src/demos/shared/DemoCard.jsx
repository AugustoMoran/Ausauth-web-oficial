import React from 'react';
import { motion } from 'framer-motion';

const DemoCard = ({
  children,
  className = '',
  onClick,
  hover = true,
  padding = 'p-6',
  ...props
}) => {
  return (
    <motion.div
      onClick={onClick}
      whileHover={hover ? { y: -4, boxShadow: '0 20px 40px rgba(0,0,0,0.3)' } : {}}
      className={`rounded-2xl overflow-hidden transition-all duration-300 ${padding} ${onClick ? 'cursor-pointer' : ''} ${className}`}
      style={{ background: 'var(--demo-bg-card)', border: '1px solid var(--demo-border)' }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default DemoCard;
