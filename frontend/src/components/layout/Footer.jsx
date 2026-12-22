import { Link } from 'react-router-dom';
import config from '../../config/app';
import { whatsappLink } from '../../utils/whatsapp';
import { StaggerContainer, StaggerItem } from '../ui/MotionPrimitives';

const Footer = () => (
  <footer className="relative overflow-hidden border-t border-white/10 bg-[#05060A] text-zinc-400 pb-24 lg:pb-0">
    <div className="pointer-events-none absolute -left-16 top-0 h-48 w-48 rounded-full bg-[#1EB6FF]/10 blur-[90px]" />
    <div className="pointer-events-none absolute -right-10 bottom-0 h-48 w-48 rounded-full bg-[#7C5CFF]/10 blur-[90px]" />
    <StaggerContainer className="relative max-w-6xl mx-auto px-4 sm:px-6 py-14 grid gap-10 md:grid-cols-4">
      <StaggerItem>
        <Link to="/" className="inline-flex items-center gap-3">
          <img src="/logooficial.png" alt="AUSAUTH" className="h-10 w-auto" />
          <span className="text-white font-semibold tracking-wide">AUSAUTH</span>
        </Link>
        <p className="mt-4 text-sm leading-relaxed">
          Desarrollo digital para empresas, emprendimientos y comercios. Diseñamos e implementamos sitios, tiendas, sistemas y aplicaciones a medida.
        </p>
      </StaggerItem>

      <StaggerItem>
        <h2 className="text-sm font-semibold text-white mb-3">Navegación</h2>
        <ul className="space-y-2 text-sm">
          <li><Link className="hover:text-white" to="/">Inicio</Link></li>
          <li><Link className="hover:text-white" to="/servicios">Servicios</Link></li>
          <li><Link className="hover:text-white" to="/demos">Demos</Link></li>
          <li><Link className="hover:text-white" to="/nosotros">Nosotros</Link></li>
          <li><Link className="hover:text-white" to="/proyectos">Proyectos</Link></li>
          <li><Link className="hover:text-white" to="/contact">Contacto</Link></li>
          <li><Link className="hover:text-white" to="/downloads">Recursos</Link></li>
        </ul>
      </StaggerItem>

      <StaggerItem>
        <h2 className="text-sm font-semibold text-white mb-3">Servicios</h2>
        <ul className="space-y-2 text-sm">
          <li><Link className="hover:text-white" to="/servicios#desarrollo-web">Desarrollo web</Link></li>
          <li><Link className="hover:text-white" to="/servicios#ecommerce">Ecommerce y marketplaces</Link></li>
          <li><Link className="hover:text-white" to="/servicios#sistemas">Sistemas empresariales</Link></li>
          <li><Link className="hover:text-white" to="/servicios#aplicaciones">Aplicaciones</Link></li>
          <li><Link className="hover:text-white" to="/servicios#integraciones">Automatizaciones e integraciones</Link></li>
        </ul>
      </StaggerItem>

      <StaggerItem>
        <h2 className="text-sm font-semibold text-white mb-3">Demos</h2>
        <ul className="space-y-2 text-sm">
          <li><Link className="hover:text-white" to="/demos/ecommerce">Tienda online</Link></li>
          <li><Link className="hover:text-white" to="/demos/restaurant">Restaurante</Link></li>
          <li><Link className="hover:text-white" to="/demos/realestate">Inmobiliaria</Link></li>
          <li><Link className="hover:text-white" to="/demos/salon">Estética</Link></li>
          <li><Link className="hover:text-white" to="/demos/gym">Gimnasio</Link></li>
        </ul>
        <div className="mt-5 flex flex-col gap-2 text-sm">
          <a className="text-white hover:text-[#1EB6FF]" href={config.instagramUrl} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a className="text-white hover:text-[#1EB6FF]" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </div>
      </StaggerItem>
    </StaggerContainer>
    <div className="relative border-t border-white/10">
      <p className="max-w-6xl mx-auto px-4 sm:px-6 py-5 text-xs text-zinc-500">
        © {new Date().getFullYear()} AUSAUTH. Todos los derechos reservados.
      </p>
    </div>
  </footer>
);

export default Footer;
