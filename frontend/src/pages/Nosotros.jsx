import { Link } from 'react-router-dom';
import Seo from '../components/seo/Seo';
import { whatsappLink } from '../utils/whatsapp';

const points = [
  {
    title: 'Qué es AUSAUTH',
    text: 'Somos una empresa de desarrollo digital. Diseñamos, desarrollamos e implementamos soluciones tecnológicas para empresas, emprendimientos y comercios.',
  },
  {
    title: 'Qué problemas tomamos',
    text: 'Presencia comercial poco clara, ventas que no tienen un canal propio, operaciones repartidas en planillas y herramientas que no se conectan entre sí.',
  },
  {
    title: 'Cómo trabajamos',
    text: 'Primero entendemos el proceso. Después definimos un alcance concreto y lo construimos: interfaz, lógica, datos e integraciones que hagan falta.',
  },
  {
    title: 'Soluciones personalizadas',
    text: 'Un sitio institucional, una tienda, un sistema interno o una aplicación no se resuelven con el mismo producto. El alcance se arma para cada caso.',
  },
  {
    title: 'Calidad y funcionalidad',
    text: 'La prioridad es que la solución se pueda usar: que cargue, que se entienda y que cumpla la tarea para la que fue pedida.',
  },
];

const Nosotros = () => (
  <div className="bg-[#090909] text-white">
    <Seo
      title="Nosotros | AUSAUTH"
      description="AUSAUTH es una empresa de desarrollo digital. Diseñamos e implementamos sitios, sistemas y aplicaciones a medida."
      path="/nosotros"
    />
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <p className="text-sm text-[#F97316] mb-3">La empresa</p>
      <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight max-w-3xl">
        Tecnología aplicada al trabajo real de un negocio
      </h1>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {points.map((point) => (
          <article key={point.title} className="border-t border-white/10 pt-5">
            <h2 className="text-xl font-semibold">{point.title}</h2>
            <p className="mt-3 text-zinc-400 leading-relaxed">{point.text}</p>
          </article>
        ))}
      </div>
      <div className="mt-14 flex flex-wrap gap-3">
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#F97316] px-5 py-3 text-sm font-semibold text-black">
          Escribir por WhatsApp
        </a>
        <Link to="/demos" className="rounded-full border border-white/15 px-5 py-3 text-sm font-semibold">
          Ver demostraciones
        </Link>
      </div>
    </div>
  </div>
);

export default Nosotros;
