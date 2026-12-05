import { motion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];
const viewport = { once: true, margin: '-60px' };

export const FadeIn = ({ children, className = '', delay = 0, ...props }) => (
  <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={viewport}
    transition={{ duration: 0.65, delay, ease }}
    className={className}
    {...props}
  >
    {children}
  </motion.div>
);

export const StaggerContainer = ({ as = 'div', children, className = '', ...props }) => {
  const Component = motion[as];

  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.12 } },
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

  return (
    <Component
      viewport={viewport}
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
      }}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
};
