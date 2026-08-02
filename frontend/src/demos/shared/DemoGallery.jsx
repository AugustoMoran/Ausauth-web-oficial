import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const DemoGallery = ({ images, columns = 3 }) => {
  const [selected, setSelected] = useState(null);
  const colClass = columns === 2 ? 'grid-cols-2' : columns === 4 ? 'grid-cols-2 md:grid-cols-4' : 'grid-cols-2 md:grid-cols-3';

  return (
  <>
    <div className={`grid ${colClass} gap-4`}>
      {images.map((img, i) => (
        <motion.div
          key={i}
          whileHover={{ scale: 1.02 }}
          className="relative aspect-square rounded-2xl overflow-hidden cursor-pointer group"
          onClick={() => setSelected(img)}
        >
          <img src={img.src || img} alt={img.alt || ''} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
        </motion.div>
      ))}
    </div>

    <AnimatePresence>
      {selected && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/90"
          onClick={() => setSelected(null)}
        >
          <motion.img
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
            src={selected.src || selected}
            alt=""
            className="max-w-full max-h-[90vh] rounded-2xl object-contain"
          />
        </motion.div>
      )}
    </AnimatePresence>
  </>
  );
};

export default DemoGallery;
