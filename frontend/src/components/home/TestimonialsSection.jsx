import { useGetTestimonialsQuery } from '../../services/testimonialsApi';
import { Star, MessageSquare } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from '../ui/MotionPrimitives';

const TestimonialsSection = () => {
  const { data: testimonials = [], isLoading } = useGetTestimonialsQuery();

  if (isLoading || testimonials.length === 0) return null;

  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#05060A] py-24">
      <div className="absolute top-0 right-0 h-[420px] w-[420px] rounded-full bg-[#7C5CFF]/10 blur-[150px]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-16 text-center">
          <FadeIn className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#1EB6FF]/10 px-4 py-2 text-sm font-medium text-[#1EB6FF]">
            <MessageSquare size={16} /> Casos de éxito
          </FadeIn>
          <FadeIn delay={0.08}>
            <h2 className="font-display text-4xl font-semibold text-white md:text-5xl">
              Confían en nuestra visión
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-400">
              La mejor forma de conocer nuestro trabajo es escuchando a quienes ya lo han experimentado.
            </p>
          </FadeIn>
        </div>

        <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <StaggerItem
              key={t._id}
              className="group relative rounded-[1.6rem] border border-white/10 bg-[#101218] p-8 transition-all hover:border-[#1EB6FF]/30"
            >
              <div className="mb-6 flex gap-1 text-[#1EB6FF]">
                {[...Array(t.estrellas || 0)].map((_, j) => (
                  <Star key={j} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="mb-8 text-lg leading-relaxed text-zinc-300">"{t.comentario}"</p>
              <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                <div className="h-12 w-12 overflow-hidden rounded-full bg-zinc-800">
                  {t.imagen?.url ? (
                    <img src={t.imagen.url} alt={t.nombre} className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-zinc-800 font-bold text-zinc-500">
                      {t.nombre?.[0]}
                    </div>
                  )}
                </div>
                <div>
                  <h4 className="font-semibold text-white">{t.nombre}</h4>
                  <p className="text-xs uppercase tracking-widest text-zinc-500">
                    {t.puesto} {t.empresa && `/ ${t.empresa}`}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default TestimonialsSection;
