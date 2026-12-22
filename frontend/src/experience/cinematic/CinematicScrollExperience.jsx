import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SceneCanvas from '../canvas/SceneCanvas';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';
import { canUseWebGL } from '../canvas/webgl';
import CinematicOverlay from './CinematicOverlay';
import { CINEMATIC_BEATS, beatOpacity } from './cinematicBeats';
import { createFrameScrubber } from './frameScrubber';
import { createVideoScrubber } from './videoScrubber';
import { whatsappLink } from '../../utils/whatsapp';
import './cinematic.css';

gsap.registerPlugin(ScrollTrigger);

const CinematicScene = lazy(() => import('./CinematicScene'));

function useDesktopScene() {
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

function useFrameMode() {
  const [frameMode, setFrameMode] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 1023px)');
    const onChange = () => setFrameMode(media.matches);
    onChange();
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return frameMode;
}

function applyBeats(nodes, cta, progress) {
  CINEMATIC_BEATS.forEach((beat, index) => {
    const node = nodes[index];
    if (!node) return;
    const opacity = beatOpacity(progress, beat.start, beat.end);
    node.style.opacity = String(opacity);
    node.style.transform = `translateY(${(1 - opacity) * 16}px)`;
    node.style.pointerEvents = beat.cta && opacity > 0.85 ? 'auto' : 'none';
  });
  if (cta) cta.style.pointerEvents = progress >= 0.86 ? 'auto' : 'none';
}

function readProgress(section, stage) {
  const rect = section.getBoundingClientRect();
  const scrollable = Math.max(1, section.offsetHeight - stage.offsetHeight);
  const passed = 64 - rect.top;
  return Math.min(1, Math.max(0, passed / scrollable));
}

export default function CinematicScrollExperience() {
  const reduced = usePrefersReducedMotion();
  const desktopScene = useDesktopScene();
  const frameMode = useFrameMode();
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const beatsRef = useRef([]);
  const ctaRef = useRef(null);
  const progressBarRef = useRef(null);
  const progressRef = useRef(0);
  const [videoReady, setVideoReady] = useState(false);

  useLayoutEffect(() => {
    if (!reduced) applyBeats(beatsRef.current, ctaRef.current, 0);
  }, [reduced]);

  useEffect(() => {
    if (reduced) return undefined;
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return undefined;

    const paint = (progress) => {
      progressRef.current = progress;
      applyBeats(beatsRef.current, ctaRef.current, progress);
      if (progressBarRef.current) progressBarRef.current.style.width = `${progress * 100}%`;
    };

    if (frameMode) {
      const canvas = canvasRef.current;
      if (!canvas) return undefined;
      const scrubber = createFrameScrubber(canvas);
      let frame = 0;
      const update = () => {
        frame = 0;
        const progress = readProgress(section, stage);
        paint(progress);
        scrubber.setProgress(progress);
      };
      const onScroll = () => {
        if (!frame) frame = requestAnimationFrame(update);
      };
      update();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      return () => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        if (frame) cancelAnimationFrame(frame);
        scrubber.destroy();
      };
    }

    const video = videoRef.current;
    if (!video) return undefined;
    const scrubber = createVideoScrubber(video);
    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 64px',
      end: '+=640%',
      pin: stage,
      scrub: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        paint(self.progress);
        scrubber.setProgress(self.progress);
      },
    });

    paint(progressRef.current);
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 240);

    return () => {
      window.clearTimeout(refresh);
      trigger.kill();
      scrubber.destroy();
    };
  }, [reduced, frameMode]);

  const skip = () => {
    const next = sectionRef.current?.nextElementSibling;
    if (!next) return;
    if (window.__lenis) window.__lenis.scrollTo(next, { offset: -64 });
    else next.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (reduced) {
    return (
      <section className="cinematic-static" aria-label="Presentación de AUSAUTH">
        <img className="cinematic-still" src="/cinematic/ausauth-cinematic-finale.png" alt="" />
        <div className="cinematic-shade" />
        <div className="cinematic-copy">
          <article className="cinematic-beat" data-width="frame">
            <p className="cinematic-kicker">Empecemos</p>
            <h2 className="cinematic-title">Tu próximo proyecto empieza acá.</h2>
            <div className="cinematic-cta">
              <a
                href={whatsappLink('Hola, llegué a través de la web de AUSAUTH y quiero hablar de mi proyecto.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#1EB6FF] px-6 py-3 text-sm font-semibold text-[#041018]"
              >
                Hablemos de tu proyecto
              </a>
            </div>
          </article>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className={`cinematic-scroll${frameMode ? ' is-frames' : ''}`}
      aria-label="Experiencia cinematográfica de AUSAUTH"
    >
      <div ref={stageRef} className={`cinematic-stage${frameMode ? ' is-sticky' : ''}`}>
        {frameMode ? (
          <canvas ref={canvasRef} className="cinematic-frames" />
        ) : (
          <video
            ref={videoRef}
            className="cinematic-video"
            src="/cinematic/ausauth-cinematic.mp4"
            poster="/cinematic/ausauth-cinematic-poster.png"
            muted
            playsInline
            preload="auto"
            onLoadedData={() => setVideoReady(true)}
          />
        )}
        {desktopScene ? (
          <div className="cinematic-canvas">
            <SceneCanvas camera={{ position: [0, 0, 5.4], fov: 42 }} dpr={[1, 1.5]} antialias>
              <Suspense fallback={null}>
                <CinematicScene progressRef={progressRef} />
              </Suspense>
            </SceneCanvas>
          </div>
        ) : null}
        <div className="cinematic-shade" />
        <CinematicOverlay beatsRef={beatsRef} ctaRef={ctaRef} />
        <button type="button" className="cinematic-skip" onClick={skip}>
          Saltar
        </button>
        <div className="cinematic-progress" aria-hidden="true">
          <span ref={progressBarRef} />
        </div>
        <span className="sr-only">{frameMode || videoReady ? 'Secuencia lista' : 'Cargando video'}</span>
      </div>
    </section>
  );
}
