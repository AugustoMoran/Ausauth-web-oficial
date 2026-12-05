import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MessageCircle,
  ArrowUpRight,
  User,
  Building2,
  FileText,
  Sparkles,
  Copy,
  Check,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import config from '../config/app';
import Seo from '../components/seo/Seo';
import { whatsappLink } from '../utils/whatsapp';
import { FadeIn, StaggerContainer, StaggerItem } from '../components/ui/MotionPrimitives';

const QUICK_TOPICS = [
  'Sitio web / Landing',
  'Tienda online',
  'Sistema de gestión',
  'App móvil / web',
  'Automatización',
];

const InstagramIcon = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Contact = () => {
  const [form, setForm] = useState({ nombre: '', empresa: '', mensaje: '' });
  const [selectedTopic, setSelectedTopic] = useState('');
  const [copied, setCopied] = useState(false);

  const onChange = (event) =>
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const handleCopyPhone = (event) => {
    event.preventDefault();
    event.stopPropagation();
    navigator.clipboard?.writeText('+54 9 11 6839-3582');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const message = [
    'Hola, llegué a través de la web de AUSAUTH y quisiera consultar por un desarrollo digital.',
    form.nombre ? `Nombre: ${form.nombre}` : '',
    form.empresa ? `Empresa: ${form.empresa}` : '',
    selectedTopic ? `Tipo de proyecto: ${selectedTopic}` : '',
    form.mensaje ? `Necesidad: ${form.mensaje}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div className="relative min-h-screen bg-[#090909] text-white overflow-hidden">
      <Seo
        title="Contacto | AUSAUTH"
        description="Pedí un presupuesto por WhatsApp o Instagram. Contanos qué necesita tu negocio."
        path="/contact"
      />

      {/* Patrón de fondo y brillo ambiental */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[440px] bg-[radial-gradient(#ffffff10_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,#000_60%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 right-1/4 h-72 w-72 rounded-full bg-[#F97316]/[0.07] blur-[120px]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-20 grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Columna izquierda: Info + Canales directos */}
        <div className="lg:col-span-5">
          <FadeIn>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/25 bg-[#F97316]/10 px-3 py-1 text-xs font-medium text-[#F97316] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Contacto directo</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.12]">
              Contanos la necesidad del negocio
            </h1>
            <p className="mt-5 text-base sm:text-lg text-zinc-400 leading-relaxed">
              No hace falta crear una cuenta. Completá los datos y el mensaje se arma listo para enviar por WhatsApp.
            </p>
          </FadeIn>

          {/* Tarjetas de canales */}
          <StaggerContainer staggerDelay={0.08} className="mt-8 space-y-3">
            <StaggerItem>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#111111] p-4 transition-all duration-300 hover:border-[#F97316]/40 hover:bg-[#151515]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="h-10 w-10 shrink-0 rounded-xl border border-white/10 bg-white/[0.04] text-zinc-300 group-hover:border-[#F97316]/25 group-hover:bg-[#F97316]/10 group-hover:text-[#F97316] flex items-center justify-center transition-all duration-300 group-hover:scale-105">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                      <path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" />
                      <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-500">WhatsApp directo</p>
                    <p className="text-sm font-medium text-white truncate group-hover:text-[#F97316] transition-colors">
                      +54 9 11 6839-3582
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    title="Copiar número"
                    className="h-8 w-8 rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white hover:border-white/20 flex items-center justify-center transition-colors"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <span className="h-8 w-8 rounded-lg flex items-center justify-center text-zinc-500 group-hover:text-[#F97316] transition-colors">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </a>
            </StaggerItem>

            <StaggerItem>
              <a
                href={config.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#111111] p-4 transition-all duration-300 hover:border-[#F97316]/40 hover:bg-[#151515]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="h-10 w-10 shrink-0 rounded-xl border border-white/10 bg-white/[0.04] text-zinc-300 group-hover:border-[#F97316]/25 group-hover:bg-[#F97316]/10 group-hover:text-[#F97316] flex items-center justify-center transition-all duration-300 group-hover:scale-105">
                    <InstagramIcon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-500">Instagram</p>
                    <p className="text-sm font-medium text-white truncate group-hover:text-[#F97316] transition-colors">
                      @ausauth.dev
                    </p>
                  </div>
                </div>

                <span className="h-8 w-8 rounded-lg flex items-center justify-center text-zinc-500 group-hover:text-[#F97316] transition-colors shrink-0">
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </StaggerItem>
          </StaggerContainer>

          {/* Garantías breves */}
          <FadeIn delay={0.15} className="mt-7 pt-6 border-t border-white/[0.08] flex flex-wrap gap-5 text-xs text-zinc-400">
            <div className="inline-flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#F97316]" />
              <span>Respuesta en el día</span>
            </div>
            <div className="inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#F97316]" />
              <span>Presupuesto sin compromiso</span>
            </div>
          </FadeIn>
        </div>

        {/* Columna derecha: Formulario */}
        <FadeIn delay={0.1} className="lg:col-span-7">
          <form
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#111111] p-6 sm:p-8 space-y-5 shadow-2xl"
            onSubmit={(event) => {
              event.preventDefault();
              window.open(whatsappLink(message), '_blank', 'noopener,noreferrer');
            }}
          >
            {/* Selector rápido de tipo de proyecto */}
            <div>
              <span className="block text-xs font-medium text-zinc-400 mb-2.5">
                ¿Qué tipo de solución buscás? <span className="text-zinc-600">(opcional)</span>
              </span>
              <div className="flex flex-wrap gap-2">
                {QUICK_TOPICS.map((topic) => {
                  const active = selectedTopic === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setSelectedTopic(active ? '' : topic)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition-all ${
                        active
                          ? 'border-[#F97316] bg-[#F97316]/15 text-[#F97316]'
                          : 'border-white/10 bg-[#090909] text-zinc-400 hover:border-white/25 hover:text-zinc-200'
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <label className="block text-sm">
                <span className="text-zinc-300 font-medium">Nombre</span>
                <div className="relative mt-2">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input
                    required
                    name="nombre"
                    placeholder="Tu nombre"
                    value={form.nombre}
                    onChange={onChange}
                    className="w-full rounded-xl border border-white/10 bg-[#090909] pl-10 pr-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition-all focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/20"
                  />
                </div>
              </label>

              <label className="block text-sm">
                <span className="text-zinc-300 font-medium">
                  Empresa o comercio <span className="text-zinc-600 font-normal">(opcional)</span>
                </span>
                <div className="relative mt-2">
                  <Building2 className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input
                    name="empresa"
                    placeholder="Nombre del negocio"
                    value={form.empresa}
                    onChange={onChange}
                    className="w-full rounded-xl border border-white/10 bg-[#090909] pl-10 pr-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition-all focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/20"
                  />
                </div>
              </label>
            </div>

            <label className="block text-sm">
              <span className="text-zinc-300 font-medium">Qué necesitás resolver</span>
              <div className="relative mt-2">
                <FileText className="pointer-events-none absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500" />
                <textarea
                  required
                  name="mensaje"
                  rows={5}
                  placeholder="Contanos brevemente qué querés construir, mejorar o automatizar..."
                  value={form.mensaje}
                  onChange={onChange}
                  className="w-full rounded-xl border border-white/10 bg-[#090909] pl-10 pr-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition-all focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/20 resize-y"
                />
              </div>
            </label>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              className="group relative overflow-hidden w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F97316] py-3.5 px-6 text-sm font-semibold text-black hover:bg-[#fb923c] transition-all shadow-[0_0_25px_rgba(249,115,22,0.28)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
              <MessageCircle className="w-4 h-4 relative" />
              <span className="relative">Enviar consulta por WhatsApp</span>
              <ArrowUpRight className="w-4 h-4 relative transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.button>
          </form>
        </FadeIn>
      </div>
    </div>
  );
};

export default Contact;