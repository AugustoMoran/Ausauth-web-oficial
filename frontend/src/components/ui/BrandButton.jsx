import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const base =
  'group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors';

export function PrimaryButton({ href, to, children, className = '', ...props }) {
  const classes = `${base} bg-[#1EB6FF] text-[#041018] shadow-[0_0_28px_rgba(30,182,255,0.28)] hover:bg-[#4DC6FF] ${className}`;

  if (to) {
    return (
      <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} className="inline-flex">
        <Link to={to} className={classes} {...props}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.a href={href} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} className={classes} {...props}>
      {children}
    </motion.a>
  );
}

export function GhostButton({ href, to, children, className = '', ...props }) {
  const classes = `${base} border border-white/12 bg-white/[0.04] text-white hover:border-[#1EB6FF]/40 hover:bg-white/[0.08] ${className}`;

  if (to) {
    return (
      <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} className="inline-flex">
        <Link to={to} className={classes} {...props}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.a href={href} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} className={classes} {...props}>
      {children}
    </motion.a>
  );
}
