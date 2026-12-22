import { useEffect, useRef, useState } from 'react';

const VISIBLE_MS = 2800;
const EXIT_MS = 520;

function keyLogoBackground(image) {
  const canvas = document.createElement('canvas');
  const width = image.width;
  const height = image.height;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(image, 0, 0);
  const pixels = ctx.getImageData(0, 0, width, height);
  const data = pixels.data;
  const total = width * height;
  const maxAt = (pixel) => Math.max(data[pixel * 4], data[pixel * 4 + 1], data[pixel * 4 + 2]);

  const grad = new Uint16Array(total);
  for (let y = 1; y < height - 1; y += 1) {
    for (let x = 1; x < width - 1; x += 1) {
      const pixel = y * width + x;
      grad[pixel] = Math.round(Math.hypot(maxAt(pixel + 1) - maxAt(pixel - 1), maxAt(pixel + width) - maxAt(pixel - width)));
    }
  }

  const blocked = new Uint8Array(total);
  for (let pixel = 0; pixel < total; pixel += 1) {
    if (grad[pixel] >= 30 || maxAt(pixel) >= 108) blocked[pixel] = 1;
  }

  const background = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;
  const pushBackground = (pixel) => {
    if (background[pixel] || blocked[pixel]) return;
    background[pixel] = 1;
    queue[tail] = pixel;
    tail += 1;
  };

  for (let x = 0; x < width; x += 1) {
    pushBackground(x);
    pushBackground((height - 1) * width + x);
  }
  for (let y = 0; y < height; y += 1) {
    pushBackground(y * width);
    pushBackground(y * width + width - 1);
  }
  for (let pixel = 0; pixel < total; pixel += 1) {
    if (maxAt(pixel) <= 12) pushBackground(pixel);
  }

  while (head < tail) {
    const pixel = queue[head];
    head += 1;
    const x = pixel % width;
    const y = (pixel - x) / width;
    if (x > 0) pushBackground(pixel - 1);
    if (x + 1 < width) pushBackground(pixel + 1);
    if (y > 0) pushBackground(pixel - width);
    if (y + 1 < height) pushBackground(pixel + width);
  }

  const keep = new Uint8Array(total);
  for (let pixel = 0; pixel < total; pixel += 1) {
    if (!background[pixel]) keep[pixel] = 1;
  }

  const seen = new Uint8Array(total);
  const stack = new Int32Array(total);
  for (let start = 0; start < total; start += 1) {
    if (!keep[start] || seen[start]) continue;
    let stackSize = 0;
    stack[stackSize] = start;
    stackSize += 1;
    seen[start] = 1;
    const members = [];
    let bright = false;
    while (stackSize) {
      stackSize -= 1;
      const pixel = stack[stackSize];
      members.push(pixel);
      if (maxAt(pixel) >= 130) bright = true;
      const x = pixel % width;
      const y = (pixel - x) / width;
      const visit = (neighbor) => {
        if (seen[neighbor] || !keep[neighbor]) return;
        seen[neighbor] = 1;
        stack[stackSize] = neighbor;
        stackSize += 1;
      };
      if (x > 0) visit(pixel - 1);
      if (x + 1 < width) visit(pixel + 1);
      if (y > 0) visit(pixel - width);
      if (y + 1 < height) visit(pixel + width);
    }
    if (!bright) {
      for (let index = 0; index < members.length; index += 1) keep[members[index]] = 0;
    }
  }

  const neighborCount = (pixel) => {
    const x = pixel % width;
    const y = (pixel - x) / width;
    let count = 0;
    for (let dy = -1; dy <= 1; dy += 1) {
      for (let dx = -1; dx <= 1; dx += 1) {
        if (!dx && !dy) continue;
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
        if (keep[ny * width + nx]) count += 1;
      }
    }
    return count;
  };

  const prune = (limit, passes, darkMax) => {
    for (let pass = 0; pass < passes; pass += 1) {
      const drop = [];
      for (let pixel = 0; pixel < total; pixel += 1) {
        if (!keep[pixel] || maxAt(pixel) >= darkMax) continue;
        if (neighborCount(pixel) <= limit) drop.push(pixel);
      }
      for (let index = 0; index < drop.length; index += 1) keep[drop[index]] = 0;
    }
  };
  prune(4, 5, 120);
  prune(2, 3, 100);

  for (let pixel = 0; pixel < total; pixel += 1) {
    const offset = pixel * 4;
    if (!keep[pixel]) {
      data[offset + 3] = 0;
      continue;
    }
    const x = pixel % width;
    const y = (pixel - x) / width;
    const boundary = x === 0 || y === 0 || x === width - 1 || y === height - 1
      || !keep[pixel - 1] || !keep[pixel + 1] || !keep[pixel - width] || !keep[pixel + width];
    const max = maxAt(pixel);
    let alpha = 255;
    if (boundary && max < 96) alpha = Math.max(0, Math.min(255, Math.round(((max - 16) / 80) * 255)));
    data[offset + 3] = alpha;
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
