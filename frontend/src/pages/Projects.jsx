import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useGetProjectsQuery, useGetCategoriesQuery } from '../services/projectsApi';
import ProjectCard from '../components/projects/ProjectCard';
import Seo from '../components/seo/Seo';
import { whatsappLink } from '../utils/whatsapp';

const Projects = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const categoria = searchParams.get('categoria') || '';
  const search = searchParams.get('search') || '';

  const { data, isFetching } = useGetProjectsQuery({ page: 1, limit: 100, categoria, search });
  const { data: categories = [] } = useGetCategoriesQuery();
  const projects = data?.proyectos || [];

  const updateFilter = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value);
    else params.delete(key);
    setSearchParams(params);
  };

  return (
    <div className="bg-[#090909] text-white min-h-screen">
      <Seo
        title="Proyectos | AUSAUTH"
        description="Proyectos publicados por AUSAUTH. Si todavía no hay casos cargados, las demos muestran el tipo de solución que desarrollamos."
        path="/proyectos"
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <p className="text-sm text-[#F97316] mb-3">Portfolio</p>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight max-w-3xl">
          Proyectos y demostraciones
        </h1>
        <p className="mt-5 text-lg text-zinc-400 max-w-2xl leading-relaxed">
          Acá aparecen solo los proyectos cargados en el administrador. Para ver capacidad de desarrollo sin presentar clientes, entrá a las demos.
        </p>

        <div className="mt-8">
          <Link to="/demos" className="text-sm text-[#F97316] hover:text-white">Ver demos interactivas</Link>
        </div>

        <form
          className="mt-10 flex flex-col sm:flex-row gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            updateFilter('search', searchQuery.trim());
          }}
        >
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Buscar un proyecto"
            className="flex-1 rounded-xl border border-white/10 bg-[#111111] px-4 py-3 text-sm outline-none focus:border-[#F97316]"
          />
          <button type="submit" className="rounded-xl bg-white text-black px-5 py-3 text-sm font-semibold">
            Buscar
          </button>
        </form>

        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={() => updateFilter('categoria', '')} className={`rounded-full px-4 py-2 text-sm ${!categoria ? 'bg-[#F97316] text-black' : 'bg-[#111111] text-zinc-300'}`}>
            Todos
          </button>
          {categories.map((cat) => (
            <button
              key={cat._id}
              type="button"
              onClick={() => updateFilter('categoria', cat._id)}
              className={`rounded-full px-4 py-2 text-sm ${categoria === cat._id ? 'bg-[#F97316] text-black' : 'bg-[#111111] text-zinc-300'}`}
            >
              {cat.nombre}
            </button>
          ))}
        </div>

        <div className="mt-12">
          {isFetching ? (
            <p className="text-zinc-500">Cargando proyectos…</p>
          ) : projects.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-8">
              {projects.map((project) => (
                <ProjectCard key={project._id} project={project} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-white/10 bg-[#111111] p-8">
              <h2 className="text-2xl font-semibold">Todavía no hay proyectos publicados</h2>
              <p className="mt-3 text-zinc-400 max-w-xl">
                Las demos muestran tiendas, sitios gastronómicos, inmobiliarias, estética y gimnasios con datos de ejemplo.
              </p>
              <Link to="/demos" className="inline-flex mt-6 rounded-full bg-[#F97316] px-5 py-3 text-sm font-semibold text-black">
                Explorar demos
              </Link>
            </div>
          )}
        </div>

        <div className="mt-16 border-t border-white/10 pt-10">
          <h2 className="text-2xl font-semibold">¿Querés desarrollar algo para tu negocio?</h2>
          <a
            href={whatsappLink('Hola, llegué a través de la web de AUSAUTH, vi la sección de proyectos y quisiera consultar por un desarrollo digital.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex mt-5 rounded-full bg-[#F97316] px-5 py-3 text-sm font-semibold text-black"
          >
            Solicitar presupuesto
          </a>
        </div>
      </div>
    </div>
  );
};

export default Projects;
