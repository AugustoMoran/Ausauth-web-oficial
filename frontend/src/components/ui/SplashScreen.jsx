import { useEffect, useRef, useState } from 'react';

const VISIBLE_MS = 2800;
const EXIT_MS = 520;

function keyLogoBackground(image) {
  const canvas = document.createElement('canvas');
  canvas.width = image.width;
  canvas.height = image.height;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(image, 0, 0);
  const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = pixels.data;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const max = Math.max(r, g, b);
    const chroma = max - Math.min(r, g, b);

    if (max <= 24 && chroma < 18) {
      data[i + 3] = 0;
    } else if (max < 52 && chroma < 28) {
      data[i + 3] = Math.round(((max - 24) / 28) * 255);
    }
  }

  ctx.putImageData(pixels, 0, 0);
  return canvas;
}

const SplashScreen = ({ onComplete }) => {
  const [leaving, setLeaving] = useState(false);
  const [logoSrc, setLogoSrc] = useState('');
  const particlesRef = useRef(null);

  useEffect(() => {
    let active = true;
    const image = new Image();
    image.onload = () => {
      if (!active) return;
      setLogoSrc(keyLogoBackground(image).toDataURL('image/png'));
    };
    image.src = '/logo3d.png';
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const visible = reduceMotion ? 250 : VISIBLE_MS;
    const exit = reduceMotion ? 0 : EXIT_MS;

    const hide = window.setTimeout(() => {
      setLeaving(true);
      try {
        sessionStorage.setItem('ausauth_splash_seen', 'true');
      } catch {
        /* private mode */
      }
    }, visible);

    const done = window.setTimeout(onComplete, visible + exit);
    return () => {
      window.clearTimeout(hide);
      window.clearTimeout(done);
    };
  }, [onComplete]);

  useEffect(() => {
    const canvas = particlesRef.current;
    if (!canvas) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = canvas.getContext('2d');
    const particles = Array.from({ length: 42 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.6,
      s: 0.08 + Math.random() * 0.18,
      a: 0.18 + Math.random() * 0.45,
      c: Math.random() > 0.45 ? '30,182,255' : '124,92,255',
    }));

    let frame = 0;
    let last = performance.now();

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * ratio);
      canvas.height = Math.round(window.innerHeight * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = (now) => {
      const dt = Math.min(32, now - last) / 1000;
      last = now;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      particles.forEach((particle) => {
        particle.y -= particle.s * dt;
        if (particle.y < -0.02) particle.y = 1.02;
        ctx.beginPath();
        ctx.fillStyle = `rgba(${particle.c}, ${particle.a})`;
        ctx.arc(particle.x * window.innerWidth, particle.y * window.innerHeight, particle.r, 0, Math.PI * 2);
        ctx.fill();
      });
      frame = window.requestAnimationFrame(draw);
    };

    resize();
    frame = window.requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className={`splash${leaving ? ' splash-leave' : ''}`} role="status" aria-label="Cargando AUSAUTH">
      <canvas ref={particlesRef} className="splash-particles" aria-hidden="true" />
      <div className="splash-light splash-light-cyan" />
      <div className="splash-light splash-light-violet" />
      <div className="splash-ring" aria-hidden="true" />
      <div className={`splash-mark${logoSrc ? ' is-ready' : ''}`}>
        {logoSrc && <img src={logoSrc} alt="AUSAUTH" className="splash-logo" />}
        {logoSrc && <span className="splash-shine" style={{ WebkitMaskImage: `url(${logoSrc})`, maskImage: `url(${logoSrc})` }} />}
      </div>
      <div className="splash-bar" aria-hidden="true">
        <span />
      </div>
      <style>{`
        .splash {
          position: fixed;
          inset: 0;
          z-index: 99999;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 28px;
          overflow: hidden;
          background:
            radial-gradient(circle at 50% 42%, rgba(16, 28, 48, 0.9), transparent 42%),
            #05060A;
          transition: opacity ${EXIT_MS}ms ease, transform ${EXIT_MS}ms ease;
        }
        .splash-leave {
          opacity: 0;
          transform: scale(1.015);
          pointer-events: none;
        }
        .splash-particles {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }
        .splash-light {
          position: absolute;
          border-radius: 999px;
          filter: blur(28px);
          pointer-events: none;
        }
        .splash-light-cyan {
          width: min(62vw, 420px);
          height: min(62vw, 420px);
          background: radial-gradient(circle, rgba(30,182,255,0.42), transparent 68%);
          animation: splash-breathe 2.8s ease-in-out infinite;
        }
        .splash-light-violet {
          width: min(48vw, 320px);
          height: min(48vw, 320px);
          background: radial-gradient(circle, rgba(124,92,255,0.34), transparent 70%);
          animation: splash-breathe-violet 3.4s ease-in-out infinite;
        }
        .splash-ring {
          position: absolute;
          width: min(78vw, 460px);
          height: min(78vw, 460px);
          border-radius: 999px;
          border: 1px solid rgba(30,182,255,0.16);
          box-shadow: 0 0 40px rgba(30,182,255,0.08), inset 0 0 40px rgba(124,92,255,0.08);
          animation: splash-ring 2.8s ease both;
          pointer-events: none;
        }
        .splash-mark {
          position: relative;
          width: min(78vw, 420px);
          opacity: 0;
          transform: translateY(16px) scale(0.96);
        }
        .splash-mark.is-ready {
          animation: splash-in 900ms cubic-bezier(0.16, 1, 0.3, 1) both, splash-float 3.6s ease-in-out 900ms infinite;
        }
        .splash-logo {
          position: relative;
          z-index: 1;
          width: 100%;
          height: auto;
          display: block;
          filter: drop-shadow(0 18px 28px rgba(0,0,0,0.45));
        }
        .splash-shine {
          position: absolute;
          inset: 0;
          z-index: 2;
          pointer-events: none;
          background: linear-gradient(115deg, transparent 36%, rgba(255,255,255,0.55) 50%, transparent 64%);
          background-size: 220% 100%;
          -webkit-mask-size: contain;
          mask-size: contain;
          -webkit-mask-repeat: no-repeat;
          mask-repeat: no-repeat;
          -webkit-mask-position: center;
          mask-position: center;
          mix-blend-mode: screen;
          animation: splash-shine 2.4s ease 420ms both;
        }
        .splash-bar {
          position: relative;
          width: 168px;
          height: 2px;
          overflow: hidden;
          border-radius: 999px;
          background: rgba(255,255,255,0.1);
        }
        .splash-bar span {
          display: block;
          height: 100%;
          width: 0;
          background: linear-gradient(90deg, #1EB6FF, #7C5CFF);
          box-shadow: 0 0 12px rgba(30,182,255,0.7);
          animation: splash-load ${VISIBLE_MS}ms linear forwards;
        }
        @keyframes splash-in {
          from { opacity: 0; transform: translateY(18px) scale(0.94); filter: blur(8px); }
          to { opacity: 1; transform: none; filter: blur(0); }
        }
        @keyframes splash-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes splash-breathe {
          0%, 100% { transform: scale(0.94); opacity: 0.72; }
          50% { transform: scale(1.06); opacity: 1; }
        }
        @keyframes splash-breathe-violet {
          0%, 100% { transform: translate(18%, 16%) scale(0.94); opacity: 0.7; }
          50% { transform: translate(18%, 16%) scale(1.08); opacity: 1; }
        }
        @keyframes splash-ring {
          from { opacity: 0; transform: scale(0.86); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes splash-shine {
          from { background-position: 120% 0; opacity: 0; }
          18% { opacity: 1; }
          to { background-position: -40% 0; opacity: 0.15; }
        }
        @keyframes splash-load { to { width: 100%; } }
        @media (prefers-reduced-motion: reduce) {
          .splash-light, .splash-ring, .splash-mark, .splash-shine, .splash-bar span { animation: none; }
          .splash-mark { opacity: 1; transform: none; }
          .splash-bar span { width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default SplashScreen;
