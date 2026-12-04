import { useGetServicesQuery } from '../services/servicesApi';
import { serviceCatalog } from '../content/serviceCatalog';
import Seo from '../components/seo/Seo';
import { serviceWhatsappMessage, whatsappLink } from '../utils/whatsapp';

const lines = (value) => (Array.isArray(value) ? value.filter(Boolean) : []);

const ANCHORS = [
  { id: 'ecommerce', test: /ecommerce|marketplace|tienda/i },
  { id: 'sistemas', test: /sistema/i },
  { id: 'aplicaciones', test: /aplicaci/i },
  { id: 'integraciones', test: /automat|integr/i },
  { id: 'desarrollo-web', test: /web|landing|instituc/i },
];

const anchorFor = (titulo, fallback) => ANCHORS.find((item) => item.test.test(titulo || ''))?.id || fallback;

const ServiceBlock = ({ id, titulo, descripcion, problemas, funcionalidades, beneficios }) => (
  <article id={id} className="scroll-mt-24 border-t border-white/10 py-14">
    <div className="grid lg:grid-cols-12 gap-10">
      <div className="lg:col-span-5">
        <h2 className="text-3xl font-semibold tracking-tight">{titulo}</h2>
        <p className="mt-4 text-zinc-400 leading-relaxed">{descripcion}</p>
        <a
          href={whatsappLink(serviceWhatsappMessage(titulo))}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex mt-6 rounded-full bg-[#F97316] px-5 py-2.5 text-sm font-semibold text-black"
        >
          Consultar por WhatsApp
        </a>
      </div>
      <div className="lg:col-span-7 grid sm:grid-cols-3 gap-6">
        <List title="Problemas que resuelve" items={problemas} />
        <List title="Qué puede incluir" items={funcionalidades} />
        <List title="Beneficios" items={beneficios} />
      </div>
    </div>
  </article>
);

const List = ({ title, items }) => (
  <div>
    <h3 className="text-sm font-semibold text-white mb-3">{title}</h3>
    {items?.length ? (
      <ul className="space-y-2 text-sm text-zinc-400">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    ) : (
      <p className="text-sm text-zinc-600">Se define con el alcance de cada proyecto.</p>
    )}
  </div>
);

const Services = () => {
  const { data, isError } = useGetServicesQuery();
  const fromAdmin = !isError && Array.isArray(data) && data.length > 0;
  const services = fromAdmin
    ? data.map((service, index) => ({
        id: anchorFor(service.titulo, service._id || `servicio-${index}`),
        titulo: service.titulo,
        descripcion: service.descripcion,
        problemas: lines(service.problemas),
        funcionalidades: lines(service.funcionalidades),
        beneficios: lines(service.beneficios),
      }))
    : serviceCatalog;

  return (
    <div className="bg-[#090909] text-white">
      <Seo
        title="Servicios | AUSAUTH"
        description="Desarrollo web, ecommerce, sistemas empresariales, aplicaciones y automatizaciones."
        path="/servicios"
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-8">
        <p className="text-sm text-[#F97316] mb-3">Servicios</p>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight max-w-3xl">
          Lo que podemos desarrollar para tu negocio
        </h1>
        <p className="mt-5 text-lg text-zinc-400 max-w-2xl leading-relaxed">
          Cada pieza se define según la operación real. Estas son las líneas de trabajo.
        </p>
      </div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
        {services.map((service) => (
          <ServiceBlock key={service.id} {...service} />
        ))}
      </div>
    </div>
  );
};

export default Services;
