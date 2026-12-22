import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { whatsappLink } from '../../utils/whatsapp';
import { GhostButton, PrimaryButton } from '../ui/BrandButton';
import ExamplesPanel from './ExamplesPanel';

export default function CinematicHero() {
  const [activeId, setActiveId] = useState('sitio');

  return (
    <section className="relative isolate overflow-hidden border-b border-white/10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(30,182,255,0.12),transparent_32%),radial-gradient(circle_at_70%_80%,rgba(124,92,255,0.12),transparent_28%)]" />
      <div className="relative z-10 mx-auto grid max-w-6xl items-start gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8 lg:py-20">
        <div className="max-w-xl" data-reveal>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#1EB6FF]/30 bg-[#1EB6FF]/10 px-3 py-1 text-xs font-medium text-[#1EB6FF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1EB6FF] shadow-[0_0_12px_#1EB6FF]" />
            Desarrollo digital
          </p>
          <h1 className="font-display text-[2.2rem] font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
            Desarrollamos tecnología para impulsar negocios.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-300">
            Transformamos ideas y necesidades empresariales en soluciones digitales. Diseñamos y desarrollamos plataformas, sistemas y aplicaciones a medida.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <PrimaryButton href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              Solicitar presupuesto
              <ArrowUpRight size={17} />
            </PrimaryButton>
            <GhostButton to="/servicios">
              Explorar soluciones
              <ArrowRight size={17} />
            </GhostButton>
          </div>
        </div>

        <div data-reveal>
          <ExamplesPanel activeId={activeId} onActiveChange={setActiveId} />
        </div>
      </div>
    </section>
  );
}
