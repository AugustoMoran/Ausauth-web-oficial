import { motion, useReducedMotion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];
const viewport = { once: true, margin: '-60px' };

export const FadeIn = ({ children, className = '', delay = 0, ...props }) => {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: reduced ? 0 : 0.65, delay: reduced ? 0 : delay, ease }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const StaggerContainer = ({ as = 'div', children, className = '', ...props }) => {
  const Component = motion[as];
  const reduced = useReducedMotion();

  return (
    <Component
      initial={reduced ? false : 'hidden'}
      whileInView={reduced ? undefined : 'visible'}
      viewport={viewport}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: reduced ? 0 : 0.12 } },
      }}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
};

export const StaggerItem = ({ as = 'div', children, className = '', ...props }) => {
  const Component = motion[as];
  const reduced = useReducedMotion();

  return (
    <Component
      viewport={viewport}
      variants={{
        hidden: reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
        visible: { opacity: 1, y: 0, transition: { duration: reduced ? 0 : 0.6, ease } },
      }}
      initial={reduced ? false : undefined}
      animate={reduced ? { opacity: 1, y: 0 } : undefined}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
};
