import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ALL_DEMOS } from '../config/demoConfig';
import DemoWhatsApp from '../shared/DemoWhatsApp';
import config from '../../config/app';
import { trackWhatsAppClick } from '../../utils/analytics';

const DemosIndex = () => {
  const whatsappLink = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent('Hola AusAuth! Estoy viendo las DEMOS en ausauth.com. Quisiera información para desarrollar un sitio web para mi negocio.')}`;

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      {/* Top bar */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between py-2.5 px-4 sm:px-6 bg-black/90 backdrop-blur-xl border-b border-white/5">
        <Link to="/" className="flex items-center gap-2 text-sm font-bold text-gray-300 hover:text-white transition-colors">
          <span className="text-primary-400">←</span> AusAuth
        </Link>
        <p className="text-[11px] text-gray-500 hidden sm:block">Demostraciones interactivas</p>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick('demos_header')}
          className="text-xs font-bold px-4 py-2 rounded-full bg-green-500 hover:bg-green-600 text-white transition-colors"
        >
          WhatsApp
        </a>
      </div>

      <section className="relative pt-28 pb-16 px-4">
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
            className="text-lg text-gray-400 max-w-2xl mx-auto mb-8"
          >
            Explora demostraciones reales de cómo podría verse tu negocio con una web profesional desarrollada por AusAuth.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('demos_hero')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl transition-colors"
            >
              Consultar por WhatsApp
            </a>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/15 text-white font-bold rounded-xl border border-white/10 transition-colors"
            >
              Volver al sitio principal
            </Link>
          </motion.div>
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
                <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-500 group-hover:border-white/25 group-hover:scale-[1.02] group-hover:shadow-2xl group-hover:shadow-primary-500/10">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={demo.coverImage}
                      alt={demo.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div
                      className="absolute inset-0 opacity-60 mix-blend-multiply"
                      style={{ background: `linear-gradient(135deg, ${demo.colors.primary}, ${demo.colors.secondary})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="text-xs font-bold uppercase tracking-widest text-white/70">{demo.tagline}</span>
                      <h2 className="text-2xl font-black text-white mt-1">{demo.name}</h2>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-sm text-gray-400 mb-4 leading-relaxed">{demo.description}</p>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary-400 group-hover:gap-3 transition-all">
                      Explorar demo en vivo →
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 pb-24 text-center">
        <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-primary-600 to-purple-800 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white blur-3xl" />
          </div>
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4">¿Quieres una web como estas?</h2>
            <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">
              Desarrollamos sitios web profesionales para cualquier rubro. Hablemos de tu proyecto.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('demos_cta')}
                className="inline-flex items-center gap-2 px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl transition-colors"
              >
                Hablar por WhatsApp
              </a>
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-gray-900 font-bold rounded-xl hover:bg-gray-100 transition-colors"
              >
                Volver a AusAuth
              </Link>
            </div>
          </div>
        </div>
      </section>

      <DemoWhatsApp message="Hola AusAuth! Estoy viendo las DEMOS en ausauth.com. Quisiera información para desarrollar un sitio web para mi negocio." source="demos_floating" />
    </div>
  );
};

export default DemosIndex;
