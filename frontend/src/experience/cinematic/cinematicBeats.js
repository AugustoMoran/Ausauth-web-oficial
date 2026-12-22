export const CINEMATIC_DURATION = 15;

export const CINEMATIC_BEATS = [
  {
    id: 'ideas',
    kicker: 'AUSAUTH',
    title: 'Las ideas merecen convertirse en algo extraordinario.',
    start: 0,
    end: 0.12,
    width: 'wide',
  },
  {
    id: 'soluciones',
    kicker: 'Soluciones digitales',
    title: 'No hacemos solamente páginas web. Construimos soluciones digitales.',
    start: 0.13,
    end: 0.23,
    width: 'mid',
  },
  {
    id: 'servicios',
    kicker: 'Lo que construimos',
    title: 'Desarrollo web. Ecommerce. Aplicaciones. Sistemas empresariales.',
    start: 0.5,
    end: 0.62,
    width: 'mid',
  },
  {
    id: 'negocio',
    kicker: 'Para tu negocio',
    title: 'Tecnología diseñada para hacer crecer tu negocio.',
    start: 0.63,
    end: 0.74,
    width: 'mid',
  },
  {
    id: 'cierre',
    kicker: 'Empecemos',
    title: 'Tu próximo proyecto empieza acá.',
    start: 0.8,
    end: 1,
    width: 'frame',
    cta: true,
  },
];

export function beatOpacity(progress, start, end) {
  const fade = Math.min(0.035, (end - start) / 3);
  if (progress > end) return 0;
  if (start <= 0) {
    if (progress > end - fade) return Math.max(0, (end - progress) / fade);
    return 1;
  }
  if (progress < start) return 0;
  if (progress < start + fade) return (progress - start) / fade;
  if (end < 0.999 && progress > end - fade) return (end - progress) / fade;
  return 1;
}
