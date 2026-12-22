import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ALL_DEMOS } from '../config/demoConfig';
import Seo from '../../components/seo/Seo';
import { whatsappLink } from '../../utils/whatsapp';

const message = 'Hola, vi las demostraciones en la web de AUSAUTH y quisiera consultar por un desarrollo similar.';

const DemosIndex = () => (
  <div className="bg-[#05060A] text-white">
    <Seo
      title="Demos | AUSAUTH"
      description="Demostraciones ficticias de tienda, restaurante, inmobiliaria, estética y gimnasio. No son clientes de AUSAUTH."
      path="/demos"
    />

    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <p className="text-sm text-[#1EB6FF]">Demostraciones</p>
      <h1 className="font-display mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
        Ejemplos para ver cómo puede funcionar un desarrollo.
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-400">
        Son marcas ficticias. Sirven para recorrer una tienda, un restaurante, una inmobiliaria, un centro de estética y un gimnasio. No son clientes de AUSAUTH.
      </p>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {ALL_DEMOS.map((demo) => (
          <Link
            key={demo.id}
            to={`/demos/${demo.id}`}
            className="group overflow-hidden rounded-2xl border border-white/10 bg-[#101218] transition-all hover:-translate-y-1 hover:border-[#1EB6FF]/50"
          >
            <div className="flex h-7 items-center gap-1.5 border-b border-white/10 bg-[#141824] px-3">
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
            </div>
            <img src={demo.coverImage} alt="" className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
            <div className="p-5">
              <p className="text-xs text-[#1EB6FF]">Demostración</p>
              <h2 className="mt-1 text-xl font-semibold">{demo.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{demo.description}</p>
              <p className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-white">
                Ver demostración
                <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-16 rounded-3xl border border-white/10 bg-[#101218] p-8 sm:p-10">
        <h2 className="text-2xl font-semibold">¿Querés una plataforma como alguna de estas?</h2>
        <p className="mt-3 max-w-xl text-zinc-400">Contanos el rubro y qué tiene que poder hacer. La consulta se abre en WhatsApp.</p>
        <a
          href={whatsappLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex rounded-full bg-[#1EB6FF] px-5 py-2.5 text-sm font-semibold text-[#041018]"
        >
          Solicitar un desarrollo similar
        </a>
      </div>
    </div>
  </div>
);

export default DemosIndex;
