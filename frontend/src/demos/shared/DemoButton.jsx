import React from 'react';
import { motion } from 'framer-motion';
import { trackWhatsAppClick, isWhatsAppUrl } from '../../utils/analytics';

const variants = {
  primary: 'text-white shadow-lg',
  secondary: 'border',
  ghost: 'bg-transparent',
  outline: 'border-2 bg-transparent',
};

const DemoButton = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  href,
  className = '',
  disabled = false,
  trackSource,
  ...props
}) => {
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  const base = `inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${sizes[size]} ${className}`;

  const style = variant === 'primary'
    ? { background: `linear-gradient(135deg, var(--demo-primary), var(--demo-secondary))`, color: '#fff' }
    : variant === 'secondary'
    ? { background: 'var(--demo-bg-card)', color: 'var(--demo-text)', borderColor: 'var(--demo-border)' }
    : variant === 'outline'
    ? { color: 'var(--demo-primary)', borderColor: 'var(--demo-primary)' }
    : { color: 'var(--demo-text)' };

  const motionProps = {
    whileHover: disabled ? {} : { scale: 1.02 },
    whileTap: disabled ? {} : { scale: 0.98 },
  };

  if (href) {
    const handleLinkClick = (e) => {
      if (isWhatsAppUrl(href)) {
        trackWhatsAppClick(trackSource || 'demo_button', {
          label: typeof children === 'string' ? children : undefined,
        });
      }
      onClick?.(e);
    };

    return (
      <motion.a href={href} onClick={handleLinkClick} className={`${base} ${variants[variant]}`} style={style} {...motionProps} {...props}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]}`}
      style={style}
      {...motionProps}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default DemoButton;
