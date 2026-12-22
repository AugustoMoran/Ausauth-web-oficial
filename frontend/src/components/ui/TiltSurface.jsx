import { useRef } from 'react';
import usePrefersReducedMotion from '../../experience/hooks/usePrefersReducedMotion';

export default function TiltSurface({ children, className = '', max = 6 }) {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();

  const reset = () => {
    if (!ref.current) return;
    ref.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
  };

  const onMove = (event) => {
    if (reduced || event.pointerType === 'touch' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * max * 2;
    const rotateX = (0.5 - y) * max * 2;
    ref.current.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={`transition-transform duration-200 ease-out ${className}`}
      style={{ transform: 'perspective(900px) rotateX(0deg) rotateY(0deg)', transformStyle: 'preserve-3d' }}
    >
      {children}
    </div>
  );
}
