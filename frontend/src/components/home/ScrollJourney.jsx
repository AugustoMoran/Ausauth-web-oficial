import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SceneCanvas from '../../experience/canvas/SceneCanvas';
import usePrefersReducedMotion from '../../experience/hooks/usePrefersReducedMotion';
import { canUseWebGL } from '../../experience/canvas/webgl';
import ScrollShowcase from './ScrollShowcase';
import { SERVICE_EXAMPLES } from './ExamplesPanel';

const JourneyScene = lazy(() => import('../../experience/scenes/JourneyScene'));

function useDesktopJourney() {
  const reduced = usePrefersReducedMotion();
  const [desktop, setDesktop] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)');
    const onChange = () => setDesktop(media.matches);
    onChange();
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return desktop && !reduced && canUseWebGL();
}

export default function ScrollJourney() {
  const enabled = useDesktopJourney();
  const sectionRef = useRef(null);
  const progressRef = useRef(0);
  const progressBarRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const active = SERVICE_EXAMPLES[activeIndex];

  useEffect(() => {
    if (!enabled) return undefined;
    const section = sectionRef.current;
    if (!section) return undefined;
    let frame = 0;

    const update = () => {
      const rect = section.getBoundingClientRect();
      const total = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, (64 - rect.top) / total));
      progressRef.current = progress;
      const next = Math.min(SERVICE_EXAMPLES.length - 1, Math.floor(progress * SERVICE_EXAMPLES.length));
      setActiveIndex((current) => (current === next ? current : next));
      if (progressBarRef.current) progressBarRef.current.style.width = `${Math.max(6, progress * 100)}%`;
      frame = window.requestAnimationFrame(update);
    };

    frame = window.requestAnimationFrame(update);
    return () => window.cancelAnimationFrame(frame);
  }, [enabled]);

  if (!enabled) return <ScrollShowcase />;

  return (
    <section ref={sectionRef} className="relative h-[420vh] border-b border-white/10 bg-[#05060A]">
      <div className="sticky top-16 h-[calc(100svh-4rem)] overflow-hidden">
        <div className="mx-auto grid h-full max-w-6xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-[0.78fr_1.22fr]">
          <div>
            <p className="text-sm font-medium text-[#1EB6FF]">Qué resolvemos</p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">Una herramienta para cada parte del negocio</h2>
            <p className="mt-2 text-sm text-zinc-500">Seguí bajando. Cada tramo presenta un servicio.</p>

            <div className="mt-4">
              <p className="text-xs font-medium text-[#1EB6FF]">0{activeIndex + 1} / 04</p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">{active.title}</h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-300">{active.text}</p>
              <ul className="mt-4 max-w-md space-y-2">
                {active.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-zinc-400">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1EB6FF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link to={active.href} className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#1EB6FF] hover:text-white">
                Ver servicio
                <ArrowUpRight size={15} />
              </Link>
            </div>

            <div className="mt-6" aria-hidden="true">
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div ref={progressBarRef} className="h-full rounded-full bg-[#1EB6FF]" style={{ width: '6%' }} />
              </div>
              <div className="mt-3 flex gap-2">
                {SERVICE_EXAMPLES.map((item, index) => (
                  <span
                    key={item.id}
                    className={`h-1.5 rounded-full transition-all ${index === activeIndex ? 'w-8 bg-[#1EB6FF]' : 'w-3 bg-white/15'}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="relative h-[min(74vh,680px)]">
            <SceneCanvas
              className="absolute inset-0"
              camera={{ position: [0.05, 0.08, 1.85], fov: 32 }}
              dpr={2.5}
              antialias
              fallback={null}
            >
              <Suspense fallback={null}>
                <JourneyScene progressRef={progressRef} sceneId={active.id} />
              </Suspense>
            </SceneCanvas>
          </div>
        </div>
      </div>
    </section>
  );
}
