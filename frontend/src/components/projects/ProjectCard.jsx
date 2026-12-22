import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const ProjectCard = ({ project, index = 0 }) => {
  const image = project.imagenes?.[0]?.url;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.08 }}
      className="group relative"
    >
      <Link to={`/proyectos/${project._id}`} className="block overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#101218] transition-all duration-500 hover:-translate-y-1 hover:border-[#1EB6FF]/35">
        <div className="relative h-56 overflow-hidden bg-[#141824]">
          {image ? (
            <img src={image} alt={project.nombre} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#1EB6FF]/25 via-[#101218] to-[#7C5CFF]/20" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#101218] via-transparent to-transparent" />
          <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-[11px] font-medium text-[#1EB6FF] backdrop-blur-md">
            {project.categoria?.nombre || project.categoria_nombre || 'Proyecto'}
          </span>
        </div>
        <div className="p-5">
          <h3 className="text-xl font-semibold text-white">{project.nombre}</h3>
          {project.descripcion && (
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-400">{project.descripcion}</p>
          )}
          {project.tecnologias?.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tecnologias.slice(0, 4).map((tech) => (
                <span key={tech} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-zinc-300">
                  {tech}
                </span>
              ))}
            </div>
          )}
          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-sm text-zinc-400">
            <span className="group-hover:text-[#1EB6FF]">Ver proyecto</span>
            <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1EB6FF]" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProjectCard;
