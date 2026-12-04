import { Link } from 'react-router-dom';
import { ALL_DEMOS } from '../config/demoConfig';
import Seo from '../../components/seo/Seo';
import { whatsappLink } from '../../utils/whatsapp';

const message = 'Hola, vi las demostraciones en la web de AUSAUTH y quisiera consultar por un desarrollo similar.';

const DemosIndex = () => (
  <div className="min-h-screen bg-[#090909] text-white">
    <Seo
      title="Demos | AUSAUTH"
      description="Demostraciones ficticias de tienda, restaurante, inmobiliaria, estética y gimnasio. No son clientes de AUSAUTH."
      path="/demos"
    />

    <header className="border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="text-sm font-semibold tracking-tight">AUSAUTH</Link>
        <a
          href={whatsappLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-[#F97316] px-4 py-2 text-sm font-semibold text-black"
        >
          Solicitar presupuesto
        </a>
      </div>
    </header>

    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <p className="text-sm text-[#F97316]">Demostraciones</p>
      <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight max-w-3xl">
        Ejemplos para ver cómo puede funcionar un desarrollo.
      </h1>
      <p className="mt-5 max-w-2xl text-lg text-zinc-400 leading-relaxed">
        Son marcas ficticias. Sirven para recorrer una tienda, un restaurante, una inmobiliaria, un centro de estética y un gimnasio. No son clientes de AUSAUTH.
      </p>

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ALL_DEMOS.map((demo) => (
          <Link key={demo.id} to={`/demos/${demo.id}`} className="rounded-2xl border border-white/10 bg-[#111111] overflow-hidden hover:border-[#F97316]/50">
            <img src={demo.coverImage} alt="" className="h-44 w-full object-cover" loading="lazy" />
            <div className="p-5">
              <p className="text-xs text-[#F97316]">Demostración</p>
              <h2 className="mt-1 text-xl font-semibold">{demo.name}</h2>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{demo.description}</p>
              <p className="mt-4 text-sm font-medium text-white">Ver demostración</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-16 rounded-3xl border border-white/10 bg-[#111111] p-8 sm:p-10">
        <h2 className="text-2xl font-semibold">¿Querés una plataforma como alguna de estas?</h2>
        <p className="mt-3 max-w-xl text-zinc-400">Contanos el rubro y qué tiene que poder hacer. La consulta se abre en WhatsApp.</p>
        <a
          href={whatsappLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex mt-6 rounded-full bg-[#F97316] px-5 py-2.5 text-sm font-semibold text-black"
        >
          Solicitar un desarrollo similar
        </a>
      </div>
    </main>
  </div>
);

export default DemosIndex;
