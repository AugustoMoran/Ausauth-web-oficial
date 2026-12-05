import { useGetServicesQuery } from '../../services/servicesApi';
import { Building2, Globe, Settings, ShoppingBag, Smartphone, Workflow } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from '../ui/MotionPrimitives';

const iconMap = {
  Globe,
  ShoppingCart: ShoppingBag,
  ShoppingBag,
  Settings,
  Layout: Globe,
  Zap: Workflow,
  Lock: Settings,
  Cpu: Settings,
  Cloud: Globe,
  Terminal: Settings,
  ShieldCheck: Settings,
  Smartphone,
  BarChart: Building2,
  Building2,
  Workflow,
};

const ServicesSection = () => {
  const { data: services = [], isLoading } = useGetServicesQuery();

  return (
    <section className="relative overflow-hidden bg-[#090909] py-20 text-white sm:py-24" id="servicios">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F97316]/[0.03] blur-[180px]" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <FadeIn className="mb-14 text-center sm:mb-16">
          <p className="mb-4 inline-flex rounded-full border border-[#F97316]/20 bg-[#F97316]/10 px-4 py-1.5 text-xs font-bold tracking-widest text-[#F97316]">
            NUESTRO ARSENAL
          </p>
          <h2 className="mb-5 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Servicios <span className="text-[#F97316]">Core</span>
          </h2>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            No adaptamos tu negocio al software. Construimos software que se adapta a tu visión, escalando con eficiencia y elegancia técnica.
          </p>
        </FadeIn>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-[260px] rounded-3xl border border-white/10 bg-[#111111] animate-pulse" />
            ))}
          </div>
        ) : (
          <StaggerContainer className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = iconMap[service.icono] || Settings;
              return (
                <StaggerItem
                  key={service._id}
                  className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#111111]/90 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/40 hover:shadow-[0_12px_36px_rgba(249,115,22,0.08)] sm:p-8"
                >
                  <div className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[#F97316]/0 blur-3xl transition-colors duration-500 group-hover:bg-[#F97316]/10" />
                  <div className="relative">
                    <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#F97316]/20 bg-[#F97316]/10 text-[#F97316] transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-6 w-6" strokeWidth={1.8} />
                    </div>
                    <h3 className="mb-3 text-xl font-semibold text-white transition-colors group-hover:text-[#F97316] sm:text-2xl">
                      {service.titulo}
                    </h3>
                    <p className="leading-relaxed text-zinc-400">{service.descripcion}</p>
                    {service.beneficios?.length > 0 && (
                      <ul className="mt-6 space-y-3">
                        {service.beneficios.map((beneficio, index) => (
                          <li key={`${service._id}-${index}`} className="flex items-start gap-3 text-sm text-zinc-400">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]" />
                            {beneficio}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        )}
      </div>
    </section>
  );
};

export default ServicesSection;
