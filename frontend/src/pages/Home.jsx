import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  ChevronRight,
  Clock,
  Dumbbell,
  FileCheck2,
  GitBranch,
  Globe,
  Layers,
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
import Seo from '../components/seo/Seo';
import { whatsappLink } from '../utils/whatsapp';
import { ALL_DEMOS } from '../demos/config/demoConfig';
import { FadeIn, StaggerContainer, StaggerItem } from '../components/ui/MotionPrimitives';

const MotionLink = motion(Link);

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

const deliverables = [
  { title: 'Sitio comercial', text: 'Páginas que explican el negocio y abren una consulta.', icon: Globe, href: '/servicios#desarrollo-web' },
  { title: 'Tienda o plataforma', text: 'Catálogo, pedidos, stock y cobro en un solo lugar.', icon: ShoppingBag, href: '/demos/ecommerce' },
  { title: 'Sistema o aplicación', text: 'Gestión interna, usuarios y procesos a medida.', icon: Layers, href: '/servicios#sistemas' },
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
  const { data } = useGetProjectsQuery({ limit: 3, sort: 'newest' });
  const projects = data?.proyectos || [];

  return (
    <div className="bg-[#090909] text-white">
      <Seo
        title="AUSAUTH | Desarrollo digital para empresas"
        description="Diseñamos y desarrollamos sitios, tiendas online, sistemas de gestión y aplicaciones a medida."
        path="/"
      />

      <section className="relative isolate overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            maskImage: 'radial-gradient(ellipse at center, black 0%, transparent 76%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 0%, transparent 76%)',
          }}
        />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-28 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <FadeIn>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F97316]/25 bg-[#F97316]/10 px-3 py-1 text-xs font-medium text-[#F97316]">
              <motion.span
                aria-hidden="true"
                animate={{ scale: [1, 1.35, 1], opacity: [1, 0.55, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="h-1.5 w-1.5 rounded-full bg-[#F97316]"
              />
              Desarrollo digital
            </p>
            <h1 className="text-[2rem] sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08]">
              Desarrollamos tecnología para impulsar negocios.
            </h1>
            <p className="mt-6 text-lg text-zinc-400 max-w-xl leading-relaxed">
              Transformamos ideas y necesidades empresariales en soluciones digitales. Diseñamos y desarrollamos plataformas, sistemas y aplicaciones a medida.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <motion.a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2, boxShadow: '0 10px 28px rgba(249, 115, 22, 0.22)' }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex justify-center items-center gap-2 min-h-12 rounded-full bg-[#F97316] px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#fb923c]"
              >
                Solicitar presupuesto
                <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.a>
              <MotionLink
                to="/servicios"
                whileHover={{ y: -2, backgroundColor: 'rgba(255,255,255,0.1)' }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex justify-center items-center gap-2 min-h-12 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white/25"
              >
                Explorar soluciones
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </MotionLink>
            </div>
          </FadeIn>

          <FadeIn delay={0.12} className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 top-1/2 -z-10 h-64 w-64 -translate-y-1/2 rounded-full bg-[#F97316]/[0.07] blur-[130px] sm:h-80 sm:w-80"
            />
            <div className="relative rounded-3xl border border-white/10 bg-[#111111] p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
                <div>
                  <p className="text-sm font-medium text-white">Algunos ejemplos</p>
                  <p className="mt-1 text-sm text-zinc-400">También puede ser otra cosa, o una combinación.</p>
                </div>
                <span className="shrink-0 rounded-full bg-[#F97316]/10 px-3 py-1 text-xs font-medium text-[#F97316]">A medida</span>
              </div>
              <StaggerContainer as="ul" className="mt-4 space-y-3">
                {deliverables.map((item) => (
                  <StaggerItem as="li" key={item.title}>
                    <Link
                      to={item.href}
                      className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-[#1C1C1C] px-4 py-3.5 transition-all hover:border-[#F97316]/40 hover:bg-white/[0.04]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F97316]/20 bg-[#F97316]/10 text-[#F97316]">
                        <item.icon size={19} strokeWidth={1.8} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium text-white">{item.title}</span>
                        <span className="mt-1 block text-sm leading-relaxed text-zinc-400">{item.text}</span>
                      </span>
                      <ChevronRight
                        size={18}
                        className="shrink-0 text-zinc-500 transition-transform group-hover:translate-x-1 group-hover:text-[#F97316]"
                      />
                    </Link>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <FadeIn className="max-w-3xl">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">AUSAUTH desarrolla soluciones digitales</h2>
          <p className="mt-4 text-lg text-zinc-400 leading-relaxed">
            Trabajamos con empresas, emprendimientos y comercios que necesitan una web, una tienda, un sistema o una aplicación. El punto de partida es el problema del negocio, no una lista de herramientas.
          </p>
        </FadeIn>
      </section>

      <section className="border-y border-white/10 bg-[#111111]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
          <FadeIn>
            <h2 className="text-3xl font-semibold tracking-tight mb-10">Soluciones que desarrollamos</h2>
          </FadeIn>
          <StaggerContainer className="grid md:grid-cols-2 gap-4">
            {solutions.map((item) => (
              <StaggerItem key={item.href} className={item.title === 'Automatizaciones' ? 'md:col-span-2' : ''}>
                <Link to={item.href} className="group relative block h-full overflow-hidden rounded-2xl border border-white/10 bg-[#111111]/90 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/40 hover:shadow-[0_12px_36px_rgba(249,115,22,0.08)]">
                  <span className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[#F97316]/0 blur-3xl transition-colors duration-500 group-hover:bg-[#F97316]/10" />
                  <div className="relative flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F97316]/20 bg-[#F97316]/10 text-[#F97316] transition-transform duration-300 group-hover:scale-105">
                      <item.icon size={22} strokeWidth={1.8} />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-white sm:text-xl">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-400 sm:text-base">{item.text}</p>
                    </div>
                    <ArrowUpRight size={18} className="ml-auto shrink-0 text-zinc-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F97316]" />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <FadeIn><h2 className="text-3xl font-semibold tracking-tight mb-10">Qué nos diferencia</h2></FadeIn>
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {differences.map((item) => (
            <StaggerItem
              key={item.title}
              className="group rounded-2xl border border-white/[0.08] bg-[#111111] p-6 transition-all hover:border-[#F97316]/40 hover:bg-[#141414]"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F97316]/20 bg-[#F97316]/10 text-[#F97316]">
                  <item.icon size={19} strokeWidth={1.8} />
                </span>
                <span className="font-mono text-xs text-zinc-600 transition-colors group-hover:text-[#F97316]/70">
                  {item.number}
                </span>
              </div>
              <h3 className="mt-5 font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.text}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      <section className="bg-[#111111] border-y border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
          <FadeIn className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/25 bg-[#F97316]/10 px-3 py-1 text-xs font-medium text-[#F97316]">
                <MonitorPlay size={14} />
                Entornos de prueba
              </span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight">Demos interactivas</h2>
              <p className="mt-3 text-zinc-400 max-w-xl">
                Ejemplos ficticios para ver cómo puede funcionar una tienda, un restaurante, una inmobiliaria, un centro de estética o un gimnasio. No son clientes de AUSAUTH.
              </p>
            </div>
            <Link
              to="/demos"
              className="group inline-flex items-center gap-1.5 self-start rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-200 transition-all hover:border-[#F97316]/40 hover:text-white sm:self-auto"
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
                <StaggerItem
                  key={demo.id}
                  className={index < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}
                >
                  <Link
                    to={`/demos/${demo.id}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111111] transition-all duration-300 hover:border-[#F97316]/45"
                  >
                    <div className="flex h-7 shrink-0 items-center justify-between border-b border-white/[0.06] bg-[#161616] px-3.5">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2 w-2 rounded-full bg-white/15" />
                        <span className="h-2 w-2 rounded-full bg-white/15" />
                        <span className="h-2 w-2 rounded-full bg-white/15" />
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-zinc-500">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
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
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="inline-flex items-center gap-2 text-xs font-medium text-[#F97316]">
                        <Icon size={15} strokeWidth={1.8} />
                        {category}
                      </div>
                      <h3 className="mt-3 text-lg font-semibold text-white">{demo.name}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-400">{demo.description}</p>
                      <div className="mt-auto flex items-center justify-between border-t border-white/[0.06] pt-3 text-xs">
                        <span className="text-zinc-400 transition-colors group-hover:text-[#F97316]">
                          Explorar demo
                        </span>
                        <ArrowUpRight
                          size={15}
                          className="text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F97316]"
                        />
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
        <FadeIn><h2 className="text-3xl font-semibold tracking-tight mb-10">Cómo trabajamos</h2></FadeIn>
        <StaggerContainer as="ol" className="grid md:grid-cols-2 gap-6">
          {steps.map((step) => (
            <StaggerItem as="li" key={step.n} className="rounded-2xl bg-[#111111] border border-white/10 p-6">
              <span className="text-sm text-[#F97316]">{step.n}</span>
              <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-zinc-400 leading-relaxed">{step.text}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {projects.length > 0 && (
        <section className="border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
            <FadeIn className="flex items-end justify-between mb-8">
              <h2 className="text-3xl font-semibold tracking-tight">Proyectos publicados</h2>
              <Link to="/proyectos" className="group inline-flex items-center gap-1 text-sm text-[#F97316] transition-colors hover:text-white">Ver proyectos <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></Link>
            </FadeIn>
            <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.slice(0, 3).map((project) => (
                <StaggerItem key={project._id}><ProjectCard project={project} /></StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}

      <FAQSection />

      <section className="border-t border-white/10">
        <FadeIn className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#161616] via-[#111111] to-[#0a0a0a] p-6 sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 rounded-full bg-[#F97316]/15 blur-[100px] sm:h-80 sm:w-80"
            />
            <Terminal
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 right-4 h-32 w-32 text-white opacity-[0.04] sm:bottom-8 sm:right-8 sm:h-48 sm:w-48"
              strokeWidth={1}
            />
            <div className="relative z-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/25 bg-[#F97316]/10 px-3 py-1 text-xs font-medium text-[#F97316]">
                  <Sparkles size={14} />
                  ¿Tenés un proyecto en mente?
                </span>
                <h2 className="mt-5 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Contanos qué necesita tu negocio
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                  Escribinos por WhatsApp. Cuanto más claro sea el problema, más preciso puede ser el alcance.
                </p>
                <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-xs text-zinc-400 sm:text-sm">
                  <span className="inline-flex items-center gap-2">
                    <Clock size={15} className="text-[#F97316]" />
                    Respuesta rápida
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <FileCheck2 size={15} className="text-[#F97316]" />
                    Alcance detallado
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <ShieldCheck size={15} className="text-[#F97316]" />
                    Desarrollo a medida
                  </span>
                </div>
              </div>
              <motion.a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group relative inline-flex min-h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-[#F97316] px-6 py-3 text-sm font-semibold text-black shadow-[0_0_25px_rgba(249,115,22,0.3)] sm:w-auto"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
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
