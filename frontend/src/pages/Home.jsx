import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Clock,
  Dumbbell,
  FileCheck2,
  GitBranch,
  Globe,
  MessageCircle,
  MonitorPlay,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Smartphone,
  Terminal,
  UtensilsCrossed,
  Workflow,
  Wrench,
} from 'lucide-react';
import { useGetProjectsQuery } from '../services/projectsApi';
import ProjectCard from '../components/projects/ProjectCard';
import FAQSection from '../components/home/FAQSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import CinematicHero from '../components/home/CinematicHero';
import ScrollJourney from '../components/home/ScrollJourney';
import CinematicScrollExperience from '../experience/cinematic/CinematicScrollExperience';
import TiltSurface from '../components/ui/TiltSurface';
import Seo from '../components/seo/Seo';
import { whatsappLink } from '../utils/whatsapp';
import { ALL_DEMOS } from '../demos/config/demoConfig';
import { FadeIn, StaggerContainer, StaggerItem } from '../components/ui/MotionPrimitives';
import useGsapReveal from '../experience/motion/useGsapReveal';

const solutions = [
  { title: 'Desarrollo web', text: 'Sitios institucionales y landings que explican el negocio y abren una consulta.', href: '/servicios#desarrollo-web', icon: Globe },
  { title: 'Ecommerce y marketplaces', text: 'Tiendas y plataformas de venta con catálogo, stock y cobro.', href: '/servicios#ecommerce', icon: ShoppingBag },
  { title: 'Sistemas empresariales', text: 'Gestión, administración y facturación hechas para la operación real.', href: '/servicios#sistemas', icon: Building2 },
  { title: 'Aplicaciones', text: 'Productos web y multiplataforma para equipos y clientes.', href: '/servicios#aplicaciones', icon: Smartphone },
  { title: 'Automatizaciones', text: 'APIs, pagos, avisos y procesos que dejan de hacerse a mano.', href: '/servicios#integraciones', icon: Workflow },
];

const differences = [
  { title: 'Soluciones a medida', text: 'Cada proyecto parte de cómo trabaja el negocio, no de una plantilla cerrada.', icon: Wrench, number: '01' },
  { title: 'De la idea a la implementación', text: 'Diseñamos, desarrollamos y dejamos la herramienta funcionando.', icon: Rocket, number: '02' },
  { title: 'Alcance variable', text: 'Podemos hacer un sitio comercial o un sistema con usuarios, datos e integraciones.', icon: GitBranch, number: '03' },
  { title: 'Contacto directo', text: 'La consulta llega por WhatsApp, con el contexto de lo que viste en la web.', icon: MessageCircle, number: '04' },
];

const DEMO_PRESENTATION = {
  ecommerce: { icon: ShoppingBag, category: 'E-commerce' },
  restaurant: { icon: UtensilsCrossed, category: 'Gastronomía' },
  realestate: { icon: Building2, category: 'Real Estate' },
  salon: { icon: Sparkles, category: 'Estética & Turnos' },
  gym: { icon: Dumbbell, category: 'Fitness & Clubes' },
};

const steps = [
  { n: '01', title: 'Entendemos la necesidad', text: 'Escuchamos qué problema hay que resolver y qué tiene que poder hacer la solución.' },
  { n: '02', title: 'Definimos el alcance', text: 'Acordamos qué entra en la primera versión y cómo se va a usar.' },
  { n: '03', title: 'Diseñamos y desarrollamos', text: 'Construimos la interfaz, la lógica y las integraciones que el proyecto necesita.' },
  { n: '04', title: 'Entregamos', text: 'Publicamos la solución y quedamos disponibles para los ajustes de salida.' },
];

const Home = () => {
  const pageRef = useRef(null);
  const { data } = useGetProjectsQuery({ limit: 3, sort: 'newest' });
  const projects = data?.proyectos || [];
  useGsapReveal(pageRef);

  return (
    <div ref={pageRef} className="bg-[#05060A] text-white">
      <Seo
        title="AUSAUTH | Desarrollo digital para empresas"
        description="Diseñamos y desarrollamos sitios, tiendas online, sistemas de gestión y aplicaciones a medida."
        path="/"
      />

      <CinematicScrollExperience />
      <CinematicHero />
      <ScrollJourney />

      <section className="border-y border-white/10 bg-[#101218]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
          <FadeIn>
            <h2 className="font-display text-3xl font-semibold tracking-tight mb-10">Soluciones que desarrollamos</h2>
          </FadeIn>
          <StaggerContainer className="grid md:grid-cols-2 gap-4">
            {solutions.map((item) => (
              <StaggerItem key={item.href} className={item.title === 'Automatizaciones' ? 'md:col-span-2' : ''}>
                <TiltSurface className="h-full" max={5}>
                <Link to={item.href} className="group relative block h-full overflow-hidden rounded-2xl border border-white/10 bg-[#141824]/90 p-6 transition-all duration-300 hover:border-[#1EB6FF]/40 hover:shadow-[0_12px_36px_rgba(30,182,255,0.08)]">
                  <span className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[#7C5CFF]/0 blur-3xl transition-colors duration-500 group-hover:bg-[#7C5CFF]/15" />
                  <div className="relative flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#1EB6FF]/20 bg-[#1EB6FF]/10 text-[#1EB6FF] transition-transform duration-300 group-hover:scale-105">
                      <item.icon size={22} strokeWidth={1.8} />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-white sm:text-xl">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-400 sm:text-base">{item.text}</p>
                    </div>
                    <ArrowUpRight size={18} className="ml-auto shrink-0 text-zinc-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1EB6FF]" />
                  </div>
                </Link>
                </TiltSurface>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <FadeIn><h2 className="font-display text-3xl font-semibold tracking-tight mb-10">Qué nos diferencia</h2></FadeIn>
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {differences.map((item) => (
            <StaggerItem
              key={item.title}
              className="group rounded-2xl border border-white/[0.08] bg-[#101218] p-6 transition-all hover:border-[#1EB6FF]/40 hover:bg-[#141824]"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1EB6FF]/20 bg-[#1EB6FF]/10 text-[#1EB6FF]">
                  <item.icon size={19} strokeWidth={1.8} />
                </span>
                <span className="font-mono text-xs text-zinc-600 transition-colors group-hover:text-[#1EB6FF]/70">
                  {item.number}
                </span>
              </div>
              <h3 className="mt-5 font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.text}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      <section className="bg-[#101218] border-y border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
          <FadeIn className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#1EB6FF]/25 bg-[#1EB6FF]/10 px-3 py-1 text-xs font-medium text-[#1EB6FF]">
                <MonitorPlay size={14} />
                Entornos de prueba
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight">Demos interactivas</h2>
              <p className="mt-3 text-zinc-400 max-w-xl">
                Ejemplos ficticios para ver cómo puede funcionar una tienda, un restaurante, una inmobiliaria, un centro de estética o un gimnasio. No son clientes de AUSAUTH.
              </p>
            </div>
            <Link
              to="/demos"
              className="group inline-flex items-center gap-1.5 self-start rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-200 transition-all hover:border-[#1EB6FF]/40 hover:text-white sm:self-auto"
            >
              Ver todas
              <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
            {ALL_DEMOS.map((demo, index) => {
              const { icon: Icon, category } = DEMO_PRESENTATION[demo.id] || {
                icon: MonitorPlay,
                category: 'Demo interactiva',
              };

              return (
                <StaggerItem key={demo.id} className={index < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}>
                  <Link
                    to={`/demos/${demo.id}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101218] transition-all duration-300 hover:border-[#1EB6FF]/45"
                  >
                    <div className="flex h-7 shrink-0 items-center justify-between border-b border-white/[0.06] bg-[#161616] px-3.5">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2 w-2 rounded-full bg-white/15" />
                        <span className="h-2 w-2 rounded-full bg-white/15" />
                        <span className="h-2 w-2 rounded-full bg-white/15" />
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-zinc-500">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#1EB6FF]" />
                        Live preview
                      </span>
                    </div>
                    <div className="relative h-48 shrink-0 overflow-hidden">
                      <img
                        src={demo.coverImage}
                        alt={demo.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#101218] via-transparent to-transparent" />
                    </div>
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="inline-flex items-center gap-2 text-xs font-medium text-[#1EB6FF]">
                        <Icon size={15} strokeWidth={1.8} />
                        {category}
                      </div>
                      <h3 className="mt-3 text-lg font-semibold text-white">{demo.name}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-400">{demo.description}</p>
                      <div className="mt-auto flex items-center justify-between border-t border-white/[0.06] pt-3 text-xs">
                        <span className="text-zinc-400 transition-colors group-hover:text-[#1EB6FF]">Explorar demo</span>
                        <ArrowUpRight size={15} className="text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1EB6FF]" />
                      </div>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <FadeIn className="mb-10 max-w-2xl">
          <p className="text-sm font-medium text-[#1EB6FF]">Proceso</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight">Cómo trabajamos</h2>
          <p className="mt-3 text-zinc-400">Cuatro pasos, del problema del negocio a la solución publicada.</p>
        </FadeIn>
        <StaggerContainer as="ol" className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step) => (
            <StaggerItem as="li" key={step.n} className="relative rounded-2xl border border-white/10 bg-[#101218] p-6">
              <span className="font-display text-3xl font-semibold text-[#1EB6FF]">{step.n}</span>
              <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{step.text}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {projects.length > 0 && (
        <section className="border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
            <FadeIn className="flex items-end justify-between mb-8">
              <h2 className="font-display text-3xl font-semibold tracking-tight">Proyectos publicados</h2>
              <Link to="/proyectos" className="group inline-flex items-center gap-1 text-sm text-[#1EB6FF] transition-colors hover:text-white">Ver proyectos <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></Link>
            </FadeIn>
            <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.slice(0, 3).map((project) => (
                <StaggerItem key={project._id}><ProjectCard project={project} /></StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}

      <TestimonialsSection />
      <FAQSection />

      <section className="border-t border-white/10">
        <FadeIn className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#141824] via-[#101218] to-[#05060A] p-6 sm:p-12">
            <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 rounded-full bg-[#1EB6FF]/15 blur-[100px] sm:h-80 sm:w-80" />
            <div aria-hidden="true" className="pointer-events-none absolute -left-10 bottom-0 h-48 w-48 rounded-full bg-[#7C5CFF]/15 blur-[90px]" />
            <Terminal aria-hidden="true" className="pointer-events-none absolute bottom-4 right-4 h-32 w-32 text-white opacity-[0.04] sm:bottom-8 sm:right-8 sm:h-48 sm:w-48" strokeWidth={1} />
            <div className="relative z-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#1EB6FF]/25 bg-[#1EB6FF]/10 px-3 py-1 text-xs font-medium text-[#1EB6FF]">
                  <Sparkles size={14} />
                  ¿Tenés un proyecto en mente?
                </span>
                <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Contanos qué necesita tu negocio
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                  Escribinos por WhatsApp. Cuanto más claro sea el problema, más preciso puede ser el alcance.
                </p>
                <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-xs text-zinc-400 sm:text-sm">
                  <span className="inline-flex items-center gap-2"><Clock size={15} className="text-[#1EB6FF]" />Respuesta rápida</span>
                  <span className="inline-flex items-center gap-2"><FileCheck2 size={15} className="text-[#1EB6FF]" />Alcance detallado</span>
                  <span className="inline-flex items-center gap-2"><ShieldCheck size={15} className="text-[#1EB6FF]" />Desarrollo a medida</span>
                </div>
              </div>
              <motion.a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group relative inline-flex min-h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-[#1EB6FF] px-6 py-3 text-sm font-semibold text-[#041018] shadow-[0_0_25px_rgba(30,182,255,0.3)] sm:w-auto"
              >
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <MessageCircle size={17} className="relative z-10" />
                <span className="relative z-10 whitespace-nowrap">Solicitar presupuesto</span>
                <ArrowUpRight size={17} className="relative z-10 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </motion.a>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
};

export default Home;
