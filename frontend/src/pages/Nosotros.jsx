import { useRef } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/seo/Seo';
import { whatsappLink } from '../utils/whatsapp';
import useGsapReveal from '../experience/motion/useGsapReveal';
import ServiceMockup from '../components/home/ServiceMockup';
import TiltSurface from '../components/ui/TiltSurface';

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

const Nosotros = () => {
  const pageRef = useRef(null);
  useGsapReveal(pageRef);

  return (
    <div ref={pageRef} className="bg-[#05060A] text-white">
      <Seo
        title="Nosotros | AUSAUTH"
        description="AUSAUTH es una empresa de desarrollo digital. Diseñamos e implementamos sitios, sistemas y aplicaciones a medida."
        path="/nosotros"
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div data-reveal>
          <p className="mb-3 text-sm text-[#1EB6FF]">La empresa</p>
          <h1 className="font-display max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Tecnología aplicada al trabajo real de un negocio
          </h1>
        </div>
        <div data-reveal>
          <TiltSurface max={5}>
            <ServiceMockup kind="sistema" />
          </TiltSurface>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="grid gap-8 md:grid-cols-2">
          {points.map((point) => (
            <article key={point.title} className="border-t border-white/10 pt-5" data-reveal>
              <h2 className="text-xl font-semibold">{point.title}</h2>
              <p className="mt-3 leading-relaxed text-zinc-400">{point.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap gap-3">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#1EB6FF] px-5 py-3 text-sm font-semibold text-[#041018]">
            Escribir por WhatsApp
          </a>
          <Link to="/demos" className="rounded-full border border-white/15 px-5 py-3 text-sm font-semibold">
            Ver demostraciones
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Nosotros;
