import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useGetProjectQuery } from '../services/projectsApi';
import Seo from '../components/seo/Seo';
import { whatsappLink } from '../utils/whatsapp';

const Block = ({ title, text }) => {
  if (!text?.trim()) return null;
  return (
    <article className="rounded-2xl border border-white/10 bg-[#111111] p-6">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mt-3 text-zinc-400 leading-relaxed">{text}</p>
    </article>
  );
};

const ProjectDetail = () => {
  const { id } = useParams();
  const { data: project, isLoading, error } = useGetProjectQuery(id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (isLoading) {
    return <div className="min-h-[50vh] bg-[#090909] text-zinc-400 flex items-center justify-center">Cargando proyecto…</div>;
  }

  if (error || !project) {
    return (
      <div className="min-h-[50vh] bg-[#090909] text-white flex flex-col items-center justify-center px-6 text-center">
        <h1 className="text-3xl font-semibold">No encontramos este proyecto</h1>
        <Link to="/proyectos" className="mt-6 text-[#F97316]">Volver a proyectos</Link>
      </div>
    );
  }

  const message = `Hola, llegué a través de la web de AUSAUTH. Vi el proyecto ${project.nombre} y quisiera consultar por un desarrollo similar.`;

  return (
    <div className="bg-[#090909] text-white">
      <Seo
        title={`${project.nombre} | AUSAUTH`}
        description={project.descripcion || `Proyecto ${project.nombre} publicado por AUSAUTH.`}
        path={`/proyectos/${project._id}`}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <Link to="/proyectos" className="text-sm text-zinc-400 hover:text-white">Volver a proyectos</Link>
        <p className="mt-8 text-sm text-[#F97316]">{project.categoria?.nombre || 'Proyecto'}</p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-semibold tracking-tight">{project.nombre}</h1>
        {project.descripcion && <p className="mt-5 max-w-2xl text-lg text-zinc-400 leading-relaxed">{project.descripcion}</p>}

        <div className="mt-8 flex flex-wrap gap-3">
          <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#F97316] px-5 py-3 text-sm font-semibold text-black">
            Consultar por WhatsApp
          </a>
          {project.urlProyecto && (
            <a href={project.urlProyecto} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/15 px-5 py-3 text-sm">
              Ver proyecto
            </a>
          )}
          {project.urlGitHub && (
            <a href={project.urlGitHub} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/15 px-5 py-3 text-sm">
              Código
            </a>
          )}
        </div>

        {project.imagenes?.[0]?.url && (
          <img src={project.imagenes[0].url} alt={project.nombre} className="mt-10 w-full rounded-3xl border border-white/10 object-cover max-h-[520px]" />
        )}

        <div className="mt-10 grid md:grid-cols-3 gap-4">
          <Block title="El problema" text={project.problema} />
          <Block title="La solución" text={project.solucion} />
          <Block title="El resultado" text={project.resultado} />
        </div>

        {project.tecnologias?.length > 0 && (
          <div className="mt-10">
            <h2 className="text-sm font-semibold text-zinc-300">Tecnologías</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.tecnologias.map((tech) => (
                <li key={tech} className="rounded-full border border-white/10 px-3 py-1 text-sm text-zinc-300">{tech}</li>
              ))}
            </ul>
          </div>
        )}

        {project.imagenes?.length > 1 && (
          <div className="mt-10 grid md:grid-cols-2 gap-4">
            {project.imagenes.slice(1).map((img, index) => (
              <img key={img.url || index} src={img.url} alt="" className="w-full rounded-2xl border border-white/10 object-cover" loading="lazy" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetail;
