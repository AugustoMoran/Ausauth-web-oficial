import { Link } from 'react-router-dom';
import { ArrowUpRight, Building2, Globe, ShoppingBag, Smartphone } from 'lucide-react';
import ServiceMockup from './ServiceMockup';
import TiltSurface from '../ui/TiltSurface';

export const SERVICE_EXAMPLES = [
  {
    id: 'sitio',
    title: 'Sitio comercial',
    text: 'Sitios institucionales, landing pages y páginas comerciales pensadas para explicar un negocio y convertir visitas en consultas.',
    includes: ['Páginas institucionales', 'Landing pages comerciales', 'Contacto y llamados a la acción'],
    href: '/servicios#desarrollo-web',
    icon: Globe,
  },
  {
    id: 'tienda',
    title: 'Tienda o plataforma',
    text: 'Tiendas online y plataformas de venta con catálogo, gestión de productos y un proceso de compra propio.',
    includes: ['Catálogo y fichas de producto', 'Carrito y checkout', 'Gestión de productos, stock y medios de pago'],
    href: '/servicios#ecommerce',
    icon: ShoppingBag,
  },
  {
    id: 'sistema',
    title: 'Sistema de gestión',
    text: 'Herramientas administrativas y de gestión hechas a la medida de cómo trabaja la empresa.',
    includes: ['Gestión comercial y administrativa', 'Facturación y seguimiento de operaciones', 'Usuarios, permisos y paneles internos'],
    href: '/servicios#sistemas',
    icon: Building2,
  },
  {
    id: 'aplicacion',
    title: 'Aplicación',
    text: 'Aplicaciones web, progresivas y multiplataforma para equipos y clientes que necesitan algo más que un sitio.',
    includes: ['Aplicaciones web', 'Aplicaciones progresivas', 'Plataformas para distintos dispositivos'],
    href: '/servicios#aplicaciones',
    icon: Smartphone,
  },
];

export default function ExamplesPanel({ activeId, onActiveChange, layout = 'stack' }) {
  const active = SERVICE_EXAMPLES.find((item) => item.id === activeId) || SERVICE_EXAMPLES[0];

  return (
    <div className="rounded-[1.6rem] border border-white/10 bg-[#101218] p-4 sm:p-5">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-white">Algunos ejemplos</p>
          <p className="mt-1 text-sm text-zinc-400">También puede ser otra cosa, o una combinación.</p>
        </div>
        <span className="rounded-full border border-[#1EB6FF]/30 bg-[#1EB6FF]/10 px-2.5 py-1 text-[11px] font-medium text-[#1EB6FF]">
          A medida
        </span>
      </div>

      <div className={`grid gap-4 ${layout === 'split' ? 'lg:grid-cols-[0.92fr_1.08fr]' : ''}`}>
        <div className="space-y-2">
          {SERVICE_EXAMPLES.map((item) => {
            const selected = item.id === active.id;
            return (
              <Link
                key={item.id}
                to={item.href}
                onMouseEnter={() => onActiveChange(item.id)}
                onFocus={() => onActiveChange(item.id)}
                className={`flex items-start gap-3 rounded-2xl border px-3 py-3 transition-colors ${
                  selected ? 'border-[#1EB6FF]/40 bg-[#1EB6FF]/10' : 'border-white/10 bg-white/[0.02] hover:border-white/20'
                }`}
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#1EB6FF]/20 bg-[#1EB6FF]/10 text-[#1EB6FF]">
                  <item.icon size={16} />
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-1 text-sm font-semibold text-white">
                    {item.title}
                    <ArrowUpRight size={14} className="text-zinc-500" />
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-zinc-400">{item.text}</span>
                </span>
              </Link>
            );
          })}
        </div>

        <TiltSurface className="min-h-[280px]" max={5}>
          <ServiceMockup kind={active.id} />
        </TiltSurface>
      </div>
    </div>
  );
}
