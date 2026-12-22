import { motion } from 'framer-motion';
import {
  Globe,
  ShoppingBag,
  Building2,
  Smartphone,
  Workflow,
  MessageCircle,
  ArrowUpRight,
  AlertCircle,
  Layers,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { useGetServicesQuery } from '../services/servicesApi';
import { serviceCatalog } from '../content/serviceCatalog';
import Seo from '../components/seo/Seo';
import { serviceWhatsappMessage, whatsappLink } from '../utils/whatsapp';
import { FadeIn, StaggerContainer, StaggerItem } from '../components/ui/MotionPrimitives';
import { useEffect, useState } from 'react';
import ServiceMockup from '../components/home/ServiceMockup';
import TiltSurface from '../components/ui/TiltSurface';

const MOCKUP_BY_SERVICE = {
  'desarrollo-web': 'sitio',
  ecommerce: 'tienda',
  sistemas: 'sistema',
  aplicaciones: 'aplicacion',
  integraciones: 'sistema',
};

const lines = (value) => (Array.isArray(value) ? value.filter(Boolean) : []);

const ANCHORS = [
  { id: 'ecommerce', test: /ecommerce|marketplace|tienda/i },
  { id: 'sistemas', test: /sistema/i },
  { id: 'aplicaciones', test: /aplicaci/i },
  { id: 'integraciones', test: /automat|integr/i },
  { id: 'desarrollo-web', test: /web|landing|instituc/i },
];

const SERVICE_ICONS = {
  ecommerce: ShoppingBag,
  sistemas: Building2,
  aplicaciones: Smartphone,
  integraciones: Workflow,
  'desarrollo-web': Globe,
};

const LIST_META = {
  'Problemas que resuelve': {
    icon: AlertCircle,
    accent: 'text-zinc-300',
    badgeBg: 'bg-white/[0.05] border-white/10 text-zinc-300',
  },
  'Qué puede incluir': {
    icon: Layers,
    accent: 'text-[#1EB6FF]',
    badgeBg: 'bg-[#1EB6FF]/10 border-[#1EB6FF]/25 text-[#1EB6FF]',
  },
  Beneficios: {
    icon: CheckCircle2,
    accent: 'text-emerald-400',
    badgeBg: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
  },
};

const anchorFor = (titulo, fallback) =>
  ANCHORS.find((item) => item.test.test(titulo || ''))?.id || fallback;

const ListCard = ({ title, items }) => {
  const meta = LIST_META[title] || {
    icon: Layers,
    badgeBg: 'bg-[#1EB6FF]/10 border-[#1EB6FF]/25 text-[#1EB6FF]',
  };
  const Icon = meta.icon;

  return (
    <StaggerItem className="h-full">
      <div className="h-full rounded-2xl border border-white/[0.07] bg-[#0d0d0d] p-5 transition-colors duration-300 hover:border-white/15">
        <div className="flex items-center gap-2.5 mb-4">
          <div className={`h-7 w-7 rounded-lg border flex items-center justify-center shrink-0 ${meta.badgeBg}`}>
            <Icon className="w-3.5 h-3.5" />
          </div>
          <h3 className="text-sm font-semibold text-white">{title}</h3>
        </div>

        {items?.length ? (
          <ul className="space-y-2.5 text-sm text-zinc-400">
            {items.map((item) => (
              <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1EB6FF]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-zinc-600 leading-relaxed">
            Se define con el alcance de cada proyecto.
          </p>
        )}
      </div>
    </StaggerItem>
  );
};

const ServiceBlock = ({ id, index, titulo, descripcion, problemas, funcionalidades, beneficios, onActive }) => {
  const ServiceIcon = SERVICE_ICONS[id] || Globe;
  const stepNumber = String(index + 1).padStart(2, '0');
  const mockupKind = MOCKUP_BY_SERVICE[id] || 'sitio';

  return (
    <FadeIn>
      <article
        id={id}
        onMouseEnter={() => onActive?.(id)}
        onFocus={() => onActive?.(id)}
        className="group scroll-mt-28 relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111111]/90 p-6 sm:p-8 lg:p-10 transition-all duration-300 hover:border-[#1EB6FF]/35"
      >
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#1EB6FF]/[0.06] blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <div className="relative grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Columna izquierda: Info + CTA */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="h-11 w-11 rounded-2xl border border-[#1EB6FF]/25 bg-[#1EB6FF]/10 text-[#1EB6FF] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <ServiceIcon className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs text-zinc-600 group-hover:text-[#1EB6FF]/80 transition-colors">
                  /{stepNumber}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                {titulo}
              </h2>
              <p className="mt-3.5 text-sm sm:text-base text-zinc-400 leading-relaxed">
                {descripcion}
              </p>
            </div>

            <div className="mt-7">
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={whatsappLink(serviceWhatsappMessage(titulo))}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#1EB6FF] px-5 py-2.5 text-sm font-semibold text-black hover:bg-[#4DC6FF] transition-all shadow-[0_0_20px_rgba(30,182,255,0.22)]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Consultar por WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </motion.a>
            </div>
          </div>

          {/* Columna derecha: 3 sub-tarjetas */}
          <StaggerContainer
            staggerDelay={0.07}
            className="lg:col-span-7 grid gap-4 sm:grid-cols-3 lg:grid-cols-1"
          >
            <ListCard title="Problemas que resuelve" items={problemas} />
            <ListCard title="Qué puede incluir" items={funcionalidades} />
            <ListCard title="Beneficios" items={beneficios} />
          </StaggerContainer>
        </div>

        <div className="relative mt-6 lg:hidden">
          <ServiceMockup kind={mockupKind} />
        </div>
      </article>
    </FadeIn>
  );
};

const Services = () => {
  const [activeId, setActiveId] = useState('desarrollo-web');
  const { data, isError } = useGetServicesQuery();
  const fromAdmin = !isError && Array.isArray(data) && data.length > 0;
  const services = fromAdmin
    ? data.map((service, index) => ({
        id: anchorFor(service.titulo, service._id || `servicio-${index}`),
        titulo: service.titulo,
        descripcion: service.descripcion,
        problemas: lines(service.problemas),
        funcionalidades: lines(service.funcionalidades),
        beneficios: lines(service.beneficios),
      }))
    : serviceCatalog;

  useEffect(() => {
    const nodes = services.map((service) => document.getElementById(service.id)).filter(Boolean);
    if (!nodes.length) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActiveId(visible.target.id);
      },
      { threshold: [0.35, 0.6] }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [services]);

  return (
    <div className="relative min-h-screen bg-[#05060A] text-white overflow-x-clip">
      <Seo
        title="Servicios | AUSAUTH"
        description="Desarrollo web, ecommerce, sistemas empresariales, aplicaciones y automatizaciones."
        path="/servicios"
      />

      {/* Patrón de fondo sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(#ffffff10_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_60%,transparent_100%)]"
      />

      {/* Hero de Servicios */}
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-10">
        <FadeIn>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#1EB6FF]/25 bg-[#1EB6FF]/10 px-3 py-1 text-xs font-medium text-[#1EB6FF] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Servicios</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight max-w-3xl leading-[1.12]">
            Lo que podemos desarrollar para tu negocio
          </h1>
          <p className="mt-5 text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed">
            Cada pieza se define según la operación real. Estas son las líneas de trabajo.
          </p>

          {services.length > 1 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {services.map((service) => {
                const Icon = SERVICE_ICONS[service.id] || Globe;
                return (
                  <a
                    key={service.id}
                    href={`#${service.id}`}
                    onMouseEnter={() => setActiveId(service.id)}
                    onFocus={() => setActiveId(service.id)}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-zinc-300 hover:border-[#1EB6FF]/40 hover:bg-[#1EB6FF]/10 hover:text-white transition-all"
                  >
                    <Icon className="w-3.5 h-3.5 text-[#1EB6FF]" />
                    <span>{service.titulo}</span>
                  </a>
                );
              })}
            </div>
          )}
        </FadeIn>
      </div>

      {/* Lista de bloques de servicio */}
      <div className="relative mx-auto grid max-w-6xl gap-6 px-4 pb-24 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="space-y-6">
          {services.map((service, index) => (
            <ServiceBlock key={service.id} index={index} onActive={setActiveId} {...service} />
          ))}
        </div>
        <div className="hidden lg:block">
          <div className="sticky top-28">
            <TiltSurface max={5}>
              <ServiceMockup kind={MOCKUP_BY_SERVICE[activeId] || 'sitio'} />
            </TiltSurface>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;