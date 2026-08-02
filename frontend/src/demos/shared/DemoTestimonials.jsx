import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const DemoTestimonials = ({ items }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {items.map((item, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.1 }}
        className="rounded-2xl p-6"
        style={{ background: 'var(--demo-bg-card)', border: '1px solid var(--demo-border)' }}
      >
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, j) => (
            <span key={j} className="text-sm" style={{ color: j < item.rating ? 'var(--demo-accent)' : 'var(--demo-border)' }}>★</span>
          ))}
        </div>
        <p className="text-sm mb-4" style={{ color: 'var(--demo-text-muted)' }}>"{item.text}"</p>
        <div className="flex items-center gap-3">
          {item.avatar && <img src={item.avatar} alt="" className="w-10 h-10 rounded-full object-cover" loading="lazy" />}
          <div>
            <p className="text-sm font-semibold" style={{ color: 'var(--demo-text)' }}>{item.name}</p>
            {item.role && <p className="text-xs" style={{ color: 'var(--demo-text-muted)' }}>{item.role}</p>}
          </div>
        </div>
      </motion.div>
    ))}
  </div>
);

const DemoFAQ = ({ items }) => {
  const [open, setOpen] = useState(null);

  return (
    <div className="max-w-3xl mx-auto space-y-3">
      {items.map((item, i) => (
        <div
          key={i}
          className="rounded-xl overflow-hidden"
          style={{ background: 'var(--demo-bg-card)', border: '1px solid var(--demo-border)' }}
        >
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between p-5 text-left"
          >
            <span className="font-semibold text-sm" style={{ color: 'var(--demo-text)' }}>{item.question}</span>
            <motion.span animate={{ rotate: open === i ? 180 : 0 }} style={{ color: 'var(--demo-primary)' }}>▼</motion.span>
          </button>
          <AnimatePresence>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <p className="px-5 pb-5 text-sm" style={{ color: 'var(--demo-text-muted)' }}>{item.answer}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
};

const DemoNewsletter = ({ onSubmit }) => {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(email);
    setDone(true);
    setEmail('');
    setTimeout(() => setDone(false), 3000);
  };

  return (
    <div className="max-w-xl mx-auto text-center">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Tu email"
          required
          className="flex-1 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2"
          style={{ background: 'var(--demo-bg)', color: 'var(--demo-text)', border: '1px solid var(--demo-border)' }}
        />
        <button
          type="submit"
          className="px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all"
          style={{ background: 'var(--demo-primary)' }}
        >
          {done ? '✓ Suscrito' : 'Suscribirse'}
        </button>
      </form>
    </div>
  );
};

export { DemoTestimonials, DemoFAQ, DemoNewsletter };
