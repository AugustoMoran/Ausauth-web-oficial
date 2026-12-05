import React, { useState, useEffect, useRef } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { HiX, HiSparkles } from 'react-icons/hi';
import { useGetPopupConfigQuery } from '../../services/popupApi';
import config from '../../config/app';

// Imagen default: Tech Premium Agency (Unsplash)
const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80';

const DEFAULTS = {
  titulo: '¿Querés una solución para tu negocio?',
  descripcion:
    'Contanos qué necesitás. Diseñamos y desarrollamos la plataforma, el sistema o la aplicación.',
  ctaTexto: 'Escribir por WhatsApp',
  whatsappNumero: config.whatsappNumber,
  mensajePrellenado:
    'Hola, llegué a través de la web de AUSAUTH y quisiera consultar por un desarrollo digital.',
  imagen: DEFAULT_IMAGE,
  tiempoAparicion: 5,
  activo: true,
};

const WhatsAppPopup = () => {
  const [visible, setVisible] = useState(false);
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef(null);

  const { data: rawConfig } = useGetPopupConfigQuery();

  // Merge config con defaults — si un campo está vacío, cae al default
  const cfg = {
    ...DEFAULTS,
    ...rawConfig,
    titulo: rawConfig?.titulo?.trim() || DEFAULTS.titulo,
    descripcion: rawConfig?.descripcion?.trim() || DEFAULTS.descripcion,
    ctaTexto: rawConfig?.ctaTexto?.trim() || DEFAULTS.ctaTexto,
    whatsappNumero: rawConfig?.whatsappNumero?.trim() || DEFAULTS.whatsappNumero,
    mensajePrellenado: rawConfig?.mensajePrellenado?.trim() || DEFAULTS.mensajePrellenado,
    imagen: rawConfig?.imagen?.trim() || DEFAULTS.imagen,
    tiempoAparicion:
      Number(rawConfig?.tiempoAparicion) > 0
        ? Number(rawConfig.tiempoAparicion)
        : DEFAULTS.tiempoAparicion,
    activo: rawConfig?.activo !== false, // true por defecto
  };

  useEffect(() => {
    if (!cfg.activo) return;

    // No mostrar si ya se cerró en esta sesión
    if (sessionStorage.getItem('wa_popup_closed') === '1') return;

    timerRef.current = setTimeout(() => {
      setVisible(true);
      // Pequeño delay para disparar la animación de entrada
      requestAnimationFrame(() => setAnimating(true));
    }, cfg.tiempoAparicion * 1000);

    return () => clearTimeout(timerRef.current);
  }, [cfg.activo, cfg.tiempoAparicion]);

  const handleClose = () => {
    setAnimating(false);
    setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem('wa_popup_closed', '1');
    }, 350);
  };

  const waUrl = `https://wa.me/${cfg.whatsappNumero}?text=${encodeURIComponent(
    cfg.mensajePrellenado
  )}`;

  if (!visible) return null;

  return (
    <div
      className={`hidden sm:block fixed sm:bottom-8 sm:right-4 z-[9999] sm:max-w-[340px] sm:w-[320px] transition-all duration-500 ease-out ${
        animating
          ? 'opacity-100 translate-y-0 scale-100'
          : 'opacity-0 translate-y-10 scale-95'
      }`}
      style={{ transitionProperty: 'opacity, transform' }}
      role="dialog"
      aria-modal="false"
      aria-label="Consultoría Digital"
    >
      {/* GLOW EFFECT */}
      <div className="absolute -inset-1 bg-gradient-to-r from-primary-400 to-secondary-400 rounded-3xl sm:rounded-[2rem] blur opacity-15 sm:opacity-20" />

      {/* CARD BODY */}
      <div className="relative rounded-3xl sm:rounded-[2rem] overflow-hidden border border-white/10 bg-gray-950/95 sm:bg-gray-950/90 backdrop-blur-2xl shadow-2xl">

        {/* HEADER MEDIA */}
        <div className="relative hidden sm:block h-44 overflow-hidden group">
          <img
            src={cfg.imagen}
            alt="Ausauth Agency"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
            onError={(e) => { e.target.src = DEFAULT_IMAGE; }}
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent" />
          <div className="absolute inset-0 bg-primary-400/10 mix-blend-overlay" />

          {/* BADGE */}
          <div className="absolute top-3 sm:top-4 left-3 sm:left-4 flex items-center gap-1.5 sm:gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white text-[8px] sm:text-[9px] font-black px-2.5 sm:px-3 py-1 rounded-full uppercase tracking-[0.2em]">
            <span className="w-1.5 h-1.5 bg-primary-400 rounded-full animate-pulse" />
            AUSAUTH
          </div>

          {/* CLOSE */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleClose();
            }}
            className="absolute top-3 sm:top-4 right-3 sm:right-4 w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-black/80 hover:bg-rose-500 text-white flex items-center justify-center transition-all duration-300 active:scale-90 z-[100] cursor-pointer border border-white/20"
            aria-label="Cerrar"
          >
            <HiX size={18} className="sm:hidden" />
            <HiX size={20} className="hidden sm:block" />
          </button>
        </div>

        {/* CONTENT */}
        <div className="px-5 pt-3 pb-5 sm:px-6 sm:pt-4 sm:pb-6">
          <div className="flex justify-end sm:hidden">
            <button
              type="button"
              onClick={handleClose}
              className="h-9 w-9 -mr-1 rounded-full border border-white/15 text-white flex items-center justify-center"
              aria-label="Cerrar"
            >
              <HiX size={16} />
            </button>
          </div>
          <div className="mb-3 sm:mb-4">
            <h3 className="text-white font-black text-base sm:text-lg italic uppercase tracking-tighter leading-tight sm:leading-none mb-1.5 sm:mb-2">
              {cfg.titulo.split(' ').map((word, i) => i === cfg.titulo.split(' ').length - 1 ? <span key={i} className="text-primary-400">{word}</span> : word + ' ')}
            </h3>
            <p className="text-gray-400 text-[10px] sm:text-[11px] font-medium leading-relaxed">
              {cfg.descripcion}
            </p>
          </div>

          {/* CTA */}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleClose}
            className="group relative flex items-center justify-center gap-3 w-full bg-white text-black font-semibold text-sm py-3.5 rounded-xl transition-all duration-300 hover:bg-primary-400 hover:text-white active:scale-95"
          >
            <FaWhatsapp size={14} className="sm:hidden transition-transform group-hover:rotate-12" />
            <FaWhatsapp size={16} className="hidden sm:block transition-transform group-hover:rotate-12" />
            {cfg.ctaTexto}
            <div className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity blur-xl" />
          </a>

        </div>
      </div>
    </div>
  );
};

export default WhatsAppPopup;
