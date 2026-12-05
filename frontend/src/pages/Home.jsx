import { Link } from 'react-router-dom';
import { useGetProjectsQuery } from '../services/projectsApi';
import ProjectCard from '../components/projects/ProjectCard';
import FAQSection from '../components/home/FAQSection';
import Seo from '../components/seo/Seo';
import { whatsappLink } from '../utils/whatsapp';
import { ALL_DEMOS } from '../demos/config/demoConfig';

const solutions = [
  { title: 'Desarrollo web', text: 'Sitios institucionales y landings que explican el negocio y abren una consulta.', href: '/servicios#desarrollo-web' },
  { title: 'Ecommerce y marketplaces', text: 'Tiendas y plataformas de venta con catálogo, stock y cobro.', href: '/servicios#ecommerce' },
  { title: 'Sistemas empresariales', text: 'Gestión, administración y facturación hechas para la operación real.', href: '/servicios#sistemas' },
  { title: 'Aplicaciones', text: 'Productos web y multiplataforma para equipos y clientes.', href: '/servicios#aplicaciones' },
  { title: 'Automatizaciones', text: 'APIs, pagos, avisos y procesos que dejan de hacerse a mano.', href: '/servicios#integraciones' },
];

const differences = [
  { title: 'Soluciones a medida', text: 'Cada proyecto parte de cómo trabaja el negocio, no de una plantilla cerrada.' },
  { title: 'De la idea a la implementación', text: 'Diseñamos, desarrollamos y dejamos la herramienta funcionando.' },
  { title: 'Alcance variable', text: 'Podemos hacer un sitio comercial o un sistema con usuarios, datos e integraciones.' },
  { title: 'Contacto directo', text: 'La consulta llega por WhatsApp, con el contexto de lo que viste en la web.' },
];

const deliverables = [
  { title: 'Sitio comercial', text: 'Páginas que explican el negocio y abren una consulta.' },
  { title: 'Tienda o plataforma', text: 'Catálogo, pedidos, stock y cobro en un solo lugar.' },
  { title: 'Sistema o aplicación', text: 'Gestión interna, usuarios y procesos a medida.' },
];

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

      <section className="relative overflow-hidden border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-28 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div>
            <p className="text-sm text-[#F97316] font-medium mb-4">Desarrollo digital</p>
            <h1 className="text-[2rem] sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08]">
              Desarrollamos tecnología para impulsar negocios.
            </h1>
            <p className="mt-6 text-lg text-zinc-400 max-w-xl leading-relaxed">
              Transformamos ideas y necesidades empresariales en soluciones digitales. Diseñamos y desarrollamos plataformas, sistemas y aplicaciones a medida.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center items-center min-h-12 rounded-full bg-[#F97316] px-6 py-3 text-sm font-semibold text-black hover:bg-[#fb923c]"
              >
                Solicitar presupuesto
              </a>
              <Link
                to="/servicios"
                className="inline-flex justify-center items-center min-h-12 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white hover:border-white/40"
              >
                Explorar soluciones
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-white/10 bg-[#111111] p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
                <div>
                  <p className="text-sm font-medium text-white">Algunos ejemplos</p>
                  <p className="mt-1 text-sm text-zinc-400">También puede ser otra cosa, o una combinación.</p>
                </div>
                <span className="shrink-0 rounded-full bg-[#F97316]/10 px-3 py-1 text-xs font-medium text-[#F97316]">A medida</span>
              </div>
              <ul className="mt-4 space-y-3">
                {deliverables.map((item) => (
                  <li key={item.title} className="rounded-2xl border border-white/10 bg-[#1C1C1C] px-4 py-3.5">
                    <p className="text-sm font-medium text-white">{item.title}</p>
                    <p className="mt-1 text-sm text-zinc-400 leading-relaxed">{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="max-w-3xl">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">AUSAUTH desarrolla soluciones digitales</h2>
          <p className="mt-4 text-lg text-zinc-400 leading-relaxed">
            Trabajamos con empresas, emprendimientos y comercios que necesitan una web, una tienda, un sistema o una aplicación. El punto de partida es el problema del negocio, no una lista de herramientas.
          </p>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#111111]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
          <h2 className="text-3xl font-semibold tracking-tight mb-10">Soluciones que desarrollamos</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {solutions.map((item) => (
              <Link key={item.href} to={item.href} className="rounded-2xl border border-white/10 bg-[#090909] p-6 hover:border-[#F97316]/60 transition-colors">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-zinc-400 leading-relaxed">{item.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <h2 className="text-3xl font-semibold tracking-tight mb-10">Qué nos diferencia</h2>
        <div className="grid sm:grid-cols-2 gap-8">
          {differences.map((item) => (
            <div key={item.title} className="border-t border-white/10 pt-5">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-zinc-400 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#111111] border-y border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
          <div className="flex items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">Demos interactivas</h2>
              <p className="mt-3 text-zinc-400 max-w-xl">
                Ejemplos ficticios para ver cómo puede funcionar una tienda, un restaurante, una inmobiliaria, un centro de estética o un gimnasio. No son clientes de AUSAUTH.
              </p>
            </div>
            <Link to="/demos" className="hidden sm:inline text-sm text-[#F97316] hover:text-white">Ver todas</Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ALL_DEMOS.map((demo) => (
              <Link key={demo.id} to={`/demos/${demo.id}`} className="rounded-2xl border border-white/10 bg-[#090909] overflow-hidden hover:border-[#F97316]/50">
                <img src={demo.coverImage} alt="" className="h-36 w-full object-cover" loading="lazy" />
                <div className="p-5">
                  <p className="text-xs text-[#F97316] mb-1">Demostración</p>
                  <h3 className="text-lg font-semibold">{demo.name}</h3>
                  <p className="mt-1 text-sm text-zinc-400">{demo.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <h2 className="text-3xl font-semibold tracking-tight mb-10">Cómo trabajamos</h2>
        <ol className="grid md:grid-cols-2 gap-6">
          {steps.map((step) => (
            <li key={step.n} className="rounded-2xl bg-[#111111] border border-white/10 p-6">
              <span className="text-sm text-[#F97316]">{step.n}</span>
              <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-zinc-400 leading-relaxed">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {projects.length > 0 && (
        <section className="border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
            <div className="flex items-end justify-between mb-8">
              <h2 className="text-3xl font-semibold tracking-tight">Proyectos publicados</h2>
              <Link to="/proyectos" className="text-sm text-[#F97316]">Ver proyectos</Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.slice(0, 3).map((project) => (
                <ProjectCard key={project._id} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}

      <FAQSection />

      <section className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Contanos qué necesita tu negocio</h2>
            <p className="mt-3 text-zinc-400 max-w-xl">Escribinos por WhatsApp. Cuanto más claro sea el problema, más preciso puede ser el alcance.</p>
          </div>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex justify-center rounded-full bg-[#F97316] px-6 py-3 text-sm font-semibold text-black"
          >
            Solicitar presupuesto
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;
