import { useEffect, useState } from 'react';

const VISIBLE_MS = 2200;
const EXIT_MS = 480;

const SplashScreen = ({ onComplete }) => {
  const [leaving, setLeaving] = useState(false);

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

  return (
    <div className={`splash${leaving ? ' splash-leave' : ''}`} role="status" aria-label="Cargando AUSAUTH">
      <div className="splash-glow" />
      <img src="/logooficial.png" alt="" className="splash-logo" />
      <div className="splash-bar" aria-hidden="true">
        <span />
      </div>
      <style>{`
        .splash {
          position: fixed;
          inset: 0;
          z-index: 99999;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #090909;
          transition: opacity ${EXIT_MS}ms ease;
        }
        .splash-leave { opacity: 0; }
        .splash-glow {
          position: absolute;
          width: 320px;
          height: 320px;
          border-radius: 999px;
          background: radial-gradient(circle, rgba(249,115,22,0.22), transparent 68%);
          animation: splash-pulse 2.2s ease-in-out infinite;
        }
        .splash-logo {
          position: relative;
          width: min(46vw, 240px);
          height: auto;
          animation: splash-in 1.15s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .splash-bar {
          position: absolute;
          bottom: 16%;
          width: 148px;
          height: 2px;
          overflow: hidden;
          border-radius: 999px;
          background: rgba(255,255,255,0.1);
        }
        .splash-bar span {
          display: block;
          height: 100%;
          width: 0;
          background: #F97316;
          animation: splash-load ${VISIBLE_MS}ms linear forwards;
        }
        @keyframes splash-in {
          from { opacity: 0; transform: scale(0.88); filter: blur(10px); }
          to { opacity: 1; transform: scale(1); filter: blur(0); }
        }
        @keyframes splash-pulse {
          0%, 100% { transform: scale(0.94); opacity: 0.65; }
          50% { transform: scale(1.06); opacity: 1; }
        }
        @keyframes splash-load { to { width: 100%; } }
        @media (prefers-reduced-motion: reduce) {
          .splash-logo, .splash-glow, .splash-bar span { animation: none; }
          .splash-bar span { width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default SplashScreen;
