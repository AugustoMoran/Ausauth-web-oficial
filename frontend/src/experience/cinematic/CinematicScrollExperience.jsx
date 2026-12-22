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

function useNarrowScreen() {
  const [narrow, setNarrow] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 1023px)');
    const onChange = () => setNarrow(media.matches);
    onChange();
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return narrow;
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
  const desktopScene = useDesktopScene();
  const narrow = useNarrowScreen();
  const [videoFailed, setVideoFailed] = useState(false);
  const frameMode = narrow || videoFailed;
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const beatsRef = useRef([]);
  const ctaRef = useRef(null);
  const progressBarRef = useRef(null);
  const scrollHintRef = useRef(null);
  const progressRef = useRef(0);
  const [videoReady, setVideoReady] = useState(false);

  useLayoutEffect(() => {
    applyBeats(beatsRef.current, ctaRef.current, 0);
  }, [frameMode]);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return undefined;

    const paint = (progress) => {
      progressRef.current = progress;
      applyBeats(beatsRef.current, ctaRef.current, progress);
      if (progressBarRef.current) progressBarRef.current.style.width = `${progress * 100}%`;
      if (scrollHintRef.current) {
        const visible = progress < 0.02;
        scrollHintRef.current.style.opacity = visible ? '1' : '0';
        scrollHintRef.current.setAttribute('aria-hidden', visible ? 'false' : 'true');
      }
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
    let seekCheck = 0;
    const failVideo = () => setVideoFailed(true);
    const onVideoError = () => failVideo();
    video.addEventListener('error', onVideoError);
    const watch = window.setTimeout(() => {
      if (video.error || video.readyState < 2 || !Number.isFinite(video.duration) || video.duration <= 0) failVideo();
    }, 4500);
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
        if (self.progress > 0.18 && !seekCheck) {
          seekCheck = window.setTimeout(() => {
            if (video.currentTime < 0.08) failVideo();
          }, 1600);
        }
      },
    });

    paint(progressRef.current);
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 240);

    return () => {
      window.clearTimeout(refresh);
      window.clearTimeout(watch);
      window.clearTimeout(seekCheck);
      video.removeEventListener('error', onVideoError);
      trigger.kill();
      scrubber.destroy();
    };
  }, [frameMode]);

  const skip = () => {
    const next = sectionRef.current?.nextElementSibling;
    if (!next) return;
    if (window.__lenis) window.__lenis.scrollTo(next, { offset: -64 });
    else next.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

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
            onError={() => setVideoFailed(true)}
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
        <p ref={scrollHintRef} className="cinematic-scroll-hint">
          <span className="cinematic-scroll-hint-mark" aria-hidden="true" />
          <span>
            Deslizá hacia abajo{' '}
            <span className="cinematic-scroll-hint-break" aria-hidden="true" />
            para continuar
          </span>
        </p>
        <div className="cinematic-progress" aria-hidden="true">
          <span ref={progressBarRef} />
        </div>
        <span className="sr-only">{frameMode || videoReady ? 'Secuencia lista' : 'Cargando video'}</span>
      </div>
    </section>
  );
}
