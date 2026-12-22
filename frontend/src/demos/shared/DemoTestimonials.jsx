import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export const DemoTestimonials = ({ items }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {items.map((item, index) => (
      <motion.div
        key={index}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
        className="rounded-2xl p-6"
        style={{ background: 'var(--demo-bg-card)', border: '1px solid var(--demo-border)' }}
      >
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, star) => (
            <span key={star} className="text-sm" style={{ color: star < item.rating ? 'var(--demo-accent)' : 'var(--demo-border)' }}>★</span>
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

export const DemoFAQ = ({ items }) => {
  const [open, setOpen] = useState(null);
  return (
    <div className="max-w-3xl mx-auto space-y-3">
      {items.map((item, index) => (
        <div key={index} className="rounded-xl overflow-hidden" style={{ background: 'var(--demo-bg-card)', border: '1px solid var(--demo-border)' }}>
          <button type="button" onClick={() => setOpen(open === index ? null : index)} className="w-full flex items-center justify-between p-5 text-left">
            <span className="font-semibold text-sm" style={{ color: 'var(--demo-text)' }}>{item.question}</span>
            <motion.span animate={{ rotate: open === index ? 180 : 0 }} style={{ color: 'var(--demo-primary)' }}>▼</motion.span>
          </button>
          <AnimatePresence>
            {open === index && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <p className="px-5 pb-5 text-sm" style={{ color: 'var(--demo-text-muted)' }}>{item.answer}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
};

export const DemoNewsletter = ({ onSubmit }) => {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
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
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Tu email"
          required
          className="flex-1 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2"
          style={{ background: 'var(--demo-bg)', color: 'var(--demo-text)', border: '1px solid var(--demo-border)' }}
        />
        <button type="submit" className="px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all" style={{ background: 'var(--demo-primary)' }}>
          {done ? '✓ Suscrito' : 'Suscribirse'}
        </button>
      </form>
    </div>
  );
};

export default DemoTestimonials;
