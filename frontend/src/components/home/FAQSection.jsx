import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, HelpCircle, MessageSquare } from 'lucide-react';
import { useGetFAQsQuery } from '../../services/faqApi';
import { FadeIn, StaggerContainer, StaggerItem } from '../ui/MotionPrimitives';

const ease = [0.22, 1, 0.36, 1];

const DEFAULT_FAQS = [
  {
    pregunta: '¿Pueden desarrollar una solución a medida para mi negocio?',
    respuesta: 'Sí. Definimos el alcance a partir de las necesidades y la forma de trabajo de cada negocio.',
  },
  {
    pregunta: '¿Cuánto tiempo lleva desarrollar un proyecto?',
    respuesta: 'Los plazos dependen del alcance y las funcionalidades. Acordamos etapas y tiempos antes de comenzar.',
  },
  {
    pregunta: '¿Ofrecen soporte después del lanzamiento?',
    respuesta: 'Sí. Acompañamos la puesta en marcha y podemos definir el soporte que el proyecto necesite.',
  },
];

const FAQItem = ({ faq }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <StaggerItem className="rounded-2xl border border-white/[0.08] bg-[#111111] transition-colors hover:border-[#F97316]/40">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((value) => !value)}
        className="group flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
      >
        <span className="text-sm font-semibold leading-relaxed text-white sm:text-base">
          {faq.pregunta}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25, ease }}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/5 text-zinc-400 transition-colors group-hover:text-[#F97316]"
        >
          <ChevronDown size={18} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-5 text-sm leading-relaxed text-zinc-400 sm:px-6 sm:pb-6">
              {faq.respuesta}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </StaggerItem>
  );
};

const FAQSection = () => {
  const { data: faqs = [] } = useGetFAQsQuery();
  const items = Array.isArray(faqs) && faqs.length > 0 ? faqs : DEFAULT_FAQS;

  return (
    <section className="border-t border-white/10 bg-[#090909] py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        <FadeIn className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/25 bg-[#F97316]/10 px-3 py-1 text-xs font-medium text-[#F97316]">
            <HelpCircle size={15} />
            FAQ
          </div>
          <h2 className="mt-5 text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Preguntas frecuentes
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Despejamos tus dudas iniciales. Si no encuentras lo que buscas, nuestro equipo de soporte está a un click de distancia.
          </p>
          <a
            href="/contact"
            className="group mt-6 inline-flex items-center gap-2 rounded-full border border-[#F97316]/30 bg-[#F97316]/10 px-4 py-2 text-sm font-medium text-[#F97316] transition-all hover:bg-[#F97316] hover:text-black"
          >
            <MessageSquare size={16} />
            Hacer una consulta
            <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </FadeIn>

        <FadeIn delay={0.1} className="w-full lg:col-span-7">
          <StaggerContainer className="space-y-3">
            {items.map((faq) => (
              <FAQItem key={faq._id || faq.pregunta} faq={faq} />
            ))}
          </StaggerContainer>
        </FadeIn>
      </div>
    </section>
  );
};

export default FAQSection;
