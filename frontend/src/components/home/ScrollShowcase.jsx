import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import usePrefersReducedMotion from '../../experience/hooks/usePrefersReducedMotion';
import ServiceMockup from './ServiceMockup';
import TiltSurface from '../ui/TiltSurface';
import { SERVICE_EXAMPLES } from './ExamplesPanel';

export default function ScrollShowcase() {
  const sectionRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;
    const items = [...section.querySelectorAll('[data-flow]')];
    if (reduced) return undefined;

    items.forEach((item) => item.classList.add('flow-wait'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-in');
        });
      },
      { threshold: 0.28, rootMargin: '0px 0px -8% 0px' }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <section ref={sectionRef} className="border-b border-white/10 bg-[#05060A]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div data-flow className="flow-item max-w-2xl">
          <p className="text-sm font-medium text-[#1EB6FF]">Qué resolvemos</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Una herramienta para cada parte del negocio</h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400">
            Sitios, tiendas, sistemas y aplicaciones. Cada uno tiene su propio ejemplo.
          </p>
        </div>

        <div className="mt-12 space-y-8">
          {SERVICE_EXAMPLES.map((item, index) => (
            <article
              key={item.id}
              data-flow
              className="flow-item grid items-center gap-6 rounded-[1.6rem] border border-white/10 bg-[#101218] p-5 sm:p-7 lg:grid-cols-[0.9fr_1.1fr]"
              style={{ transitionDelay: reduced ? '0ms' : `${index * 40}ms` }}
            >
              <div>
                <p className="text-xs font-medium text-[#1EB6FF]">0{index + 1}</p>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">{item.text}</p>
                <ul className="mt-4 space-y-2">
                  {item.includes.map((entry) => (
                    <li key={entry} className="flex items-start gap-2 text-sm leading-relaxed text-zinc-400">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1EB6FF]" />
                      <span>{entry}</span>
                    </li>
                  ))}
                </ul>
                <Link to={item.href} className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#1EB6FF] hover:text-white">
                  Ver servicio
                  <ArrowUpRight size={15} />
                </Link>
              </div>
              <TiltSurface max={4}>
                <ServiceMockup kind={item.id} />
              </TiltSurface>
            </article>
          ))}
        </div>
      </div>
      <style>{`
        .flow-wait {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 700ms ease, transform 700ms ease;
        }
        .flow-wait.is-in {
          opacity: 1;
          transform: none;
        }
        @media (prefers-reduced-motion: reduce) {
          .flow-wait {
            opacity: 1;
            transform: none;
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}
