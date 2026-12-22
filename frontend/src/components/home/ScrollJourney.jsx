import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SceneCanvas from '../../experience/canvas/SceneCanvas';
import usePrefersReducedMotion from '../../experience/hooks/usePrefersReducedMotion';
import { canUseWebGL } from '../../experience/canvas/webgl';
import { SERVICE_EXAMPLES } from './ExamplesPanel';

const JourneyScene = lazy(() => import('../../experience/scenes/JourneyScene'));

function useCompactJourney() {
  const [compact, setCompact] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 1023px)');
    const onChange = () => setCompact(media.matches);
    onChange();
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return compact;
}

function JourneyFallback({ sceneId }) {
  return (
    <img
      src={`/journey/devices-${sceneId}.webp`}
      alt=""
      className="h-full w-full bg-[#05060A] object-contain"
    />
  );
}

export default function ScrollJourney() {
  const reduced = usePrefersReducedMotion();
  const compact = useCompactJourney();
  const [webgl] = useState(() => canUseWebGL());
  const sectionRef = useRef(null);
  const progressRef = useRef(0);
  const progressBarRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [sceneReady, setSceneReady] = useState(false);
  const active = SERVICE_EXAMPLES[activeIndex];
  const markReady = useCallback(() => setSceneReady(true), []);

  useEffect(() => {
    import('../../experience/scenes/JourneyScene');
    SERVICE_EXAMPLES.forEach((item) => {
      const image = new Image();
      image.src = `/journey/devices-${item.id}.webp`;
    });
  }, []);

  useEffect(() => {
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
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[420vh] border-b border-white/10 bg-[#05060A]">
      <div className="journey-stage sticky top-16 overflow-hidden">
        <div className="mx-auto flex h-full w-full max-w-6xl flex-col gap-3 px-4 py-3 lg:grid lg:grid-cols-[0.78fr_1.22fr] lg:items-center lg:gap-6 lg:px-6 lg:py-0">
          <div className="min-h-0 shrink-0">
            <p className="text-sm font-medium text-[#1EB6FF]">Qué resolvemos</p>
            <h2 className="mt-2 hidden font-display text-2xl font-semibold tracking-tight sm:text-3xl lg:block">Una herramienta para cada parte del negocio</h2>
            <p className="mt-2 hidden text-sm text-zinc-500 lg:block">Seguí bajando. Cada tramo presenta un servicio.</p>

            <div className="mt-3 lg:mt-4">
              <p className="text-xs font-medium text-[#1EB6FF]">0{activeIndex + 1} / 04</p>
              <h3 className="mt-2 font-display text-xl font-semibold tracking-tight sm:text-2xl">{active.title}</h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-300 lg:mt-3">{active.text}</p>
              <ul className="mt-3 hidden max-w-md space-y-2 lg:mt-4 lg:block">
                {active.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-zinc-400">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1EB6FF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link to={active.href} className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#1EB6FF] hover:text-white lg:mt-5">
                Ver servicio
                <ArrowUpRight size={15} />
              </Link>
            </div>

            <div className="mt-4 lg:mt-6" aria-hidden="true">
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

          <div className="relative min-h-0 flex-1 lg:h-[min(74vh,680px)] lg:flex-none">
            <div className="absolute inset-y-0 left-0 right-12 lg:right-0">
              {(!webgl || !sceneReady) && (
                <div className="absolute inset-0">
                  <JourneyFallback sceneId={active.id} />
                </div>
              )}
              {webgl ? (
                <SceneCanvas
                  className={`absolute inset-0 ${sceneReady ? 'opacity-100' : 'opacity-0'}`}
                  camera={{ position: [0.05, 0.08, compact ? 2.05 : 1.85], fov: compact ? 34 : 32 }}
                  dpr={compact ? [1, 1.5] : 2.5}
                  antialias
                  allowReducedMotion
                  fallback={<JourneyFallback sceneId={active.id} />}
                >
                  <Suspense fallback={null}>
                    <JourneyScene
                      progressRef={progressRef}
                      sceneId={active.id}
                      compact={compact}
                      calm={reduced}
                      onReady={markReady}
                    />
                  </Suspense>
                </SceneCanvas>
              ) : null}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .journey-stage { height: calc(100vh - 4rem); }
        @supports (height: 100svh) {
          .journey-stage { height: calc(100svh - 4rem); }
        }
      `}</style>
    </section>
  );
}
