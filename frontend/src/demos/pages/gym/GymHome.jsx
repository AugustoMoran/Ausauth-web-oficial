import { useState } from 'react';
import { motion } from 'framer-motion';
import DemoNavbar from '../../shared/DemoNavbar';
import DemoHero from '../../shared/DemoHero';
import DemoSection from '../../shared/DemoSection';
import DemoCard from '../../shared/DemoCard';
import DemoButton from '../../shared/DemoButton';
import DemoForm from '../../shared/DemoForm';
import DemoGallery from '../../shared/DemoGallery';
import DemoModal from '../../shared/DemoModal';
import DemoCTASection from '../../shared/DemoCTASection';
import { DemoTestimonials } from '../../shared/DemoTestimonials';
import { plans, classes, trainers, supplements, routines, blogPosts, testimonials, schedule, gallery } from '../../data/gym';

const formatPrice = (n) => `$${n.toLocaleString('es-AR')}`;

const GymHome = () => {
  const [showImc, setShowImc] = useState(false);
  const [showJoin, setShowJoin] = useState(false);
  const [weight, setWeight] = useState(70);
  const [height, setHeight] = useState(175);
  const [day, setDay] = useState('Lunes');

  const imc = weight / (height / 100) ** 2;
  const imcLabel = imc < 18.5 ? 'Bajo peso' : imc < 25 ? 'Normal' : imc < 30 ? 'Sobrepeso' : 'Obesidad';
  const imcColor = imc < 18.5 ? '#3b82f6' : imc < 25 ? '#22c55e' : imc < 30 ? '#f59e0b' : '#ef4444';

  const navLinks = [
    { label: 'Planes', href: '#planes' },
    { label: 'Clases', href: '#clases' },
    { label: 'Horarios', href: '#horarios' },
    { label: 'Tienda', href: '#tienda' },
  ];

  return (
    <div className="pt-[92px]">
      <DemoNavbar links={navLinks} actions={[{ label: 'Inscribirse', onClick: () => setShowJoin(true) }]} />

      <DemoHero
        title="Transforma Tu Vida Hoy"
        subtitle="PowerFit Gym"
        description="Instalaciones de primer nivel, entrenadores certificados y un ambiente que te motiva a superar tus límites."
        image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&h=1080&fit=crop"
        cta={{ label: 'Ver Planes', href: '#planes' }}
        ctaSecondary={{ label: 'Calculadora IMC', onClick: () => setShowImc(true) }}
      />

      <DemoSection id="planes" subtitle="Membresías" title="Nuestros Planes">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div key={plan.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
              <DemoCard className={`text-center relative ${plan.popular ? 'ring-2' : ''}`} style={plan.popular ? { ringColor: 'var(--demo-primary)' } : {}}>
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold text-white" style={{ background: 'var(--demo-primary)' }}>
                    Más Popular
                  </span>
                )}
                <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--demo-text)' }}>{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-black" style={{ color: plan.color }}>{formatPrice(plan.price)}</span>
                  <span className="text-sm" style={{ color: 'var(--demo-text-muted)' }}>/{plan.period}</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="text-sm flex items-center gap-2" style={{ color: 'var(--demo-text-muted)' }}>
                      <span style={{ color: plan.color }}>✓</span> {feature}
                    </li>
                  ))}
                </ul>
                <DemoButton onClick={() => setShowJoin(true)} className="w-full" variant={plan.popular ? 'primary' : 'secondary'}>
                  Elegir Plan
                </DemoButton>
              </DemoCard>
            </motion.div>
          ))}
        </div>
      </DemoSection>

      <DemoSection id="clases" subtitle="Entrenamiento" title="Clases Grupales">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.map((item) => (
            <DemoCard key={item.name} padding="p-0">
              <img src={item.image} alt={item.name} className="w-full aspect-[3/2] object-cover" loading="lazy" />
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold" style={{ color: 'var(--demo-text)' }}>{item.name}</h3>
                  <span
                    className="text-xs px-2 py-1 rounded-full"
                    style={{
                      background: item.intensity === 'Alta' ? '#ef444420' : item.intensity === 'Media' ? '#f59e0b20' : '#22c55e20',
                      color: item.intensity === 'Alta' ? '#ef4444' : item.intensity === 'Media' ? '#f59e0b' : '#22c55e',
                    }}
                  >
                    {item.intensity}
                  </span>
                </div>
                <p className="text-sm mb-1" style={{ color: 'var(--demo-text-muted)' }}>👤 {item.instructor}</p>
                <p className="text-sm" style={{ color: 'var(--demo-text-muted)' }}>🕐 {item.time} — {item.duration}</p>
              </div>
            </DemoCard>
          ))}
        </div>
      </DemoSection>

      <DemoSection subtitle="Expertos" title="Nuestros Profesores">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {trainers.map((trainer) => (
            <DemoCard key={trainer.name} className="text-center">
              <img src={trainer.image} alt={trainer.name} className="w-20 h-20 rounded-full object-cover mx-auto mb-3" loading="lazy" />
              <h3 className="font-bold text-sm" style={{ color: 'var(--demo-text)' }}>{trainer.name}</h3>
              <p className="text-xs" style={{ color: 'var(--demo-primary)' }}>{trainer.role}</p>
              <p className="text-xs mt-1" style={{ color: 'var(--demo-text-muted)' }}>{trainer.specialty}</p>
            </DemoCard>
          ))}
        </div>
      </DemoSection>

      <DemoSection id="horarios" subtitle="Calendario" title="Horarios de Clases">
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-wrap gap-2 mb-6 justify-center">
            {Object.keys(schedule).map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => setDay(label)}
                className="px-3 py-2 rounded-xl text-sm font-semibold"
                style={{
                  background: day === label ? 'var(--demo-primary)' : 'var(--demo-bg-card)',
                  color: day === label ? '#fff' : 'var(--demo-text-muted)',
                  border: '1px solid var(--demo-border)',
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <DemoCard>
            <div className="space-y-3">
              {schedule[day]?.map((slot) => (
                <div key={slot} className="flex items-center justify-between py-3" style={{ borderBottom: '1px solid var(--demo-border)' }}>
                  <span className="font-semibold" style={{ color: 'var(--demo-text)' }}>{slot}</span>
                  <DemoButton size="sm" variant="secondary">Reservar</DemoButton>
                </div>
              ))}
            </div>
          </DemoCard>
        </div>
      </DemoSection>

      <DemoSection subtitle="Rutinas" title="Planes de Entrenamiento">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {routines.map((routine) => (
            <DemoCard key={routine.title} padding="p-0">
              <img src={routine.image} alt={routine.title} className="w-full aspect-[3/2] object-cover" loading="lazy" />
              <div className="p-5">
                <h3 className="font-bold mb-2" style={{ color: 'var(--demo-text)' }}>{routine.title}</h3>
                <div className="flex gap-3 text-xs" style={{ color: 'var(--demo-text-muted)' }}>
                  <span>📊 {routine.level}</span>
                  <span>⏱ {routine.duration}</span>
                  <span>🏋️ {routine.exercises} ejercicios</span>
                </div>
              </div>
            </DemoCard>
          ))}
        </div>
      </DemoSection>

      <DemoSection id="tienda" subtitle="Suplementos" title="Tienda del Gym">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {supplements.map((item) => (
            <DemoCard key={item.name} padding="p-0" className="text-center">
              <img src={item.image} alt={item.name} className="w-full aspect-square object-cover" loading="lazy" />
              <div className="p-4">
                <span className="text-xs" style={{ color: 'var(--demo-primary)' }}>{item.category}</span>
                <h3 className="font-semibold text-sm mt-1" style={{ color: 'var(--demo-text)' }}>{item.name}</h3>
                <p className="font-bold mt-1" style={{ color: 'var(--demo-primary)' }}>{formatPrice(item.price)}</p>
              </div>
            </DemoCard>
          ))}
        </div>
      </DemoSection>

      <DemoSection subtitle="Blog" title="Tips & Consejos">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {blogPosts.map((post) => (
            <DemoCard key={post.title} padding="p-0">
              <img src={post.image} alt={post.title} className="w-full aspect-[3/2] object-cover" loading="lazy" />
              <div className="p-5">
                <span className="text-xs" style={{ color: 'var(--demo-primary)' }}>{post.date}</span>
                <h3 className="font-bold mt-1" style={{ color: 'var(--demo-text)' }}>{post.title}</h3>
              </div>
            </DemoCard>
          ))}
        </div>
      </DemoSection>

      <DemoSection subtitle="Galería" title="Nuestras Instalaciones">
        <DemoGallery images={gallery} />
      </DemoSection>

      <DemoSection subtitle="Motivación" title="Testimonios">
        <DemoTestimonials items={testimonials} />
      </DemoSection>

      <DemoCTASection
        title="Empieza Tu Transformación"
        description="Primera semana gratis — Sin compromiso"
        cta={{ label: 'Inscribirse Ahora', onClick: () => setShowJoin(true) }}
        ctaSecondary={{ label: 'Calculadora IMC', onClick: () => setShowImc(true) }}
      />

      <DemoModal isOpen={showImc} onClose={() => setShowImc(false)} title="Calculadora de IMC">
        <div className="space-y-6">
          <div>
            <label className="text-sm font-medium block mb-2" style={{ color: 'var(--demo-text)' }}>Peso: {weight} kg</label>
            <input type="range" min={40} max={150} value={weight} onChange={(event) => setWeight(Number(event.target.value))} className="w-full" />
          </div>
          <div>
            <label className="text-sm font-medium block mb-2" style={{ color: 'var(--demo-text)' }}>Altura: {height} cm</label>
            <input type="range" min={140} max={220} value={height} onChange={(event) => setHeight(Number(event.target.value))} className="w-full" />
          </div>
          <div className="rounded-xl p-6 text-center" style={{ background: 'var(--demo-bg)' }}>
            <p className="text-sm mb-2" style={{ color: 'var(--demo-text-muted)' }}>Tu IMC</p>
            <p className="text-4xl font-black" style={{ color: imcColor }}>{imc.toFixed(1)}</p>
            <p className="text-sm mt-2 font-semibold" style={{ color: imcColor }}>{imcLabel}</p>
          </div>
        </div>
      </DemoModal>

      <DemoModal isOpen={showJoin} onClose={() => setShowJoin(false)} title="Inscripción">
        <DemoForm
          fields={[
            { name: 'name', label: 'Nombre completo', required: true },
            { name: 'email', label: 'Email', type: 'email', required: true },
            { name: 'phone', label: 'Teléfono', type: 'tel', required: true },
            { name: 'plan', label: 'Plan', type: 'select', required: true, options: plans.map((plan) => ({ value: plan.name, label: `${plan.name} - ${formatPrice(plan.price)}/mes` })) },
            { name: 'goal', label: 'Objetivo', type: 'select', options: [{ value: 'perder', label: 'Perder peso' }, { value: 'musculo', label: 'Ganar músculo' }, { value: 'salud', label: 'Mejorar salud' }, { value: 'rendimiento', label: 'Mejorar rendimiento' }] },
          ]}
          submitLabel="Confirmar Inscripción"
        />
      </DemoModal>
    </div>
  );
};

export default GymHome;
