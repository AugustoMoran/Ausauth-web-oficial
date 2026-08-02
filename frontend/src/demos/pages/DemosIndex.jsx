import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ALL_DEMOS } from '../config/demoConfig';

const DemosIndex = () => {
  const gradients = {
    ecommerce: 'from-purple-600 to-pink-600',
    restaurant: 'from-amber-600 to-orange-700',
    realestate: 'from-sky-600 to-indigo-700',
    salon: 'from-pink-600 to-purple-700',
    gym: 'from-red-600 to-orange-600',
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center py-2 px-4 bg-black/80 backdrop-blur-xl border-b border-white/5">
        <p className="text-xs text-gray-400">
          Demostraciones interactivas desarrolladas por <span className="text-white font-semibold">AusAuth</span>
        </p>
      </div>

      <section className="relative pt-24 pb-16 px-4">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-5xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-semibold uppercase tracking-widest text-primary-400"
          >
            Portfolio de Demos
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl font-black mt-4 mb-6 leading-tight"
          >
            Tu Negocio,{' '}
            <span className="text-primary-400">Online</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-400 max-w-2xl mx-auto"
          >
            Explora nuestras demostraciones interactivas. Cada demo muestra cómo podría verse tu negocio con una web profesional desarrollada por AusAuth.
          </motion.p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ALL_DEMOS.map((demo, i) => (
            <motion.div
              key={demo.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
            >
              <Link to={`/demos/${demo.id}`} className="group block">
                <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-500 group-hover:border-white/20 group-hover:scale-[1.02]">
                  <div className={`h-48 bg-gradient-to-br ${gradients[demo.id]} relative overflow-hidden`}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-6xl group-hover:scale-110 transition-transform duration-500">{demo.logo}</span>
                    </div>
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                  </div>
                  <div className="p-6">
                    <h2 className="text-xl font-bold mb-1 group-hover:text-primary-400 transition-colors">{demo.name}</h2>
                    <p className="text-sm text-gray-400 mb-3">{demo.tagline}</p>
                    <p className="text-sm text-gray-500 mb-4">{demo.description}</p>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary-400 group-hover:gap-3 transition-all">
                      Explorar demo →
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 pb-20 text-center">
        <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-primary-600 to-purple-800 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white blur-3xl" />
          </div>
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4">¿Quieres una web como estas?</h2>
            <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">
              Desarrollamos sitios web profesionales para cualquier rubro. Contáctanos y transforma tu negocio.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-gray-900 font-bold rounded-xl hover:bg-gray-100 transition-colors"
            >
              Volver a AusAuth
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DemosIndex;
