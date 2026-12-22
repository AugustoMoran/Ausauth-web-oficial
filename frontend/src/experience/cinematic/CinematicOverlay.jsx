import { CINEMATIC_BEATS } from './cinematicBeats';
import { whatsappLink } from '../../utils/whatsapp';

export default function CinematicOverlay({ beatsRef, ctaRef, interactive = false }) {
  return (
    <div className="cinematic-copy">
      {CINEMATIC_BEATS.map((beat, index) => (
        <article
          key={beat.id}
          ref={(node) => {
            if (beatsRef) beatsRef.current[index] = node;
          }}
          className="cinematic-beat"
          data-width={beat.width}
          style={interactive ? { opacity: 1, transform: 'none', position: 'relative' } : undefined}
        >
          <p className="cinematic-kicker">{beat.kicker}</p>
          <h2 className="cinematic-title">{beat.title}</h2>
          {beat.cta ? (
            <div className="cinematic-cta" ref={ctaRef}>
              <a
                href={whatsappLink('Hola, llegué a través de la web de AUSAUTH y quiero hablar de mi proyecto.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#1EB6FF] px-6 py-3 text-sm font-semibold text-[#041018] shadow-[0_0_28px_rgba(30,182,255,0.35)]"
              >
                Hablemos de tu proyecto
              </a>
            </div>
          ) : null}
        </article>
      ))}
    </div>
  );
}
