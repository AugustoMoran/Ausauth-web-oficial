import React, { useState } from 'react';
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
import config from '../../../config/app';
import { services, team, beforeAfter, products, promotions, testimonials, gallery } from '../../data/salon';

const formatPrice = (n) => `$${n.toLocaleString('es-AR')}`;

const SalonHome = () => {
  const [showBooking, setShowBooking] = useState(false);
  const [showGiftCard, setShowGiftCard] = useState(false);

  const navLinks = [
    { label: 'Servicios', href: '#servicios' },
    { label: 'Equipo', href: '#equipo' },
    { label: 'Galería', href: '#galeria' },
    { label: 'Productos', href: '#productos' },
  ];

  return (
    <div className="pt-[92px]">
      <DemoNavbar links={navLinks} actions={[{ label: 'Reservar Turno', onClick: () => setShowBooking(true) }]} />

      <DemoHero
        title="Belleza & Estilo Exclusivo"
        subtitle="Bella Studio"
        description="Un espacio donde la elegancia se encuentra con la innovación. Reserva tu turno y descubre tu mejor versión."
        image="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920&h=1080&fit=crop"
        cta={{ label: 'Reservar Turno', onClick: () => setShowBooking(true) }}
        ctaSecondary={{ label: 'Ver Servicios', href: '#servicios' }}
        align="left"
      />

      <DemoSection id="servicios" subtitle="Servicios" title="Nuestros Servicios" description="Tratamientos premium con productos de alta gama">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div key={service.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
              <DemoCard padding="p-0">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={service.image} alt={service.name} className="w-full h-full object-cover" loading="lazy" />
                  {service.popular && <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold text-white" style={{ background: 'var(--demo-primary)' }}>Popular</span>}
                </div>
                <div className="p-5">
                  <h3 className="font-bold mb-1" style={{ color: 'var(--demo-text)' }}>{service.name}</h3>
                  <p className="text-sm mb-3" style={{ color: 'var(--demo-text-muted)' }}>{service.description}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-bold" style={{ color: 'var(--demo-primary)' }}>{formatPrice(service.price)}</span>
                      <span className="text-xs ml-2" style={{ color: 'var(--demo-text-muted)' }}>{service.duration}</span>
                    </div>
                    <DemoButton size="sm" onClick={() => setShowBooking(true)}>Reservar</DemoButton>
                  </div>
                </div>
              </DemoCard>
            </motion.div>
          ))}
        </div>
      </DemoSection>

      <DemoSection subtitle="Precios" title="Lista de Precios">
        <DemoCard className="max-w-2xl mx-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: '1px solid var(--demo-border)' }}>
                <th className="py-3 text-left" style={{ color: 'var(--demo-text-muted)' }}>Servicio</th>
                <th className="py-3 text-center" style={{ color: 'var(--demo-text-muted)' }}>Duración</th>
                <th className="py-3 text-right" style={{ color: 'var(--demo-text-muted)' }}>Precio</th>
              </tr>
            </thead>
            <tbody>
              {services.map((s) => (
                <tr key={s.id} style={{ borderBottom: '1px solid var(--demo-border)' }}>
                  <td className="py-3" style={{ color: 'var(--demo-text)' }}>{s.name}</td>
                  <td className="py-3 text-center" style={{ color: 'var(--demo-text-muted)' }}>{s.duration}</td>
                  <td className="py-3 text-right font-bold" style={{ color: 'var(--demo-primary)' }}>{formatPrice(s.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </DemoCard>
      </DemoSection>

      <DemoSection subtitle="Ofertas" title="Promociones">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {promotions.map((promo, i) => (
            <DemoCard key={i} className="text-center relative overflow-hidden">
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-bold text-white" style={{ background: 'var(--demo-primary)' }}>-{promo.discount}</div>
              <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--demo-text)' }}>{promo.title}</h3>
              <p className="text-sm mb-4" style={{ color: 'var(--demo-text-muted)' }}>{promo.description}</p>
              <div className="flex items-center justify-center gap-3">
                <span className="text-2xl font-bold" style={{ color: 'var(--demo-primary)' }}>{formatPrice(promo.price)}</span>
                <span className="text-sm line-through" style={{ color: 'var(--demo-text-muted)' }}>{formatPrice(promo.originalPrice)}</span>
              </div>
            </DemoCard>
          ))}
        </div>
      </DemoSection>

      <DemoSection subtitle="Transformaciones" title="Antes y Después">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {beforeAfter.map((item, i) => (
            <DemoCard key={i}>
              <h3 className="font-bold text-center mb-4" style={{ color: 'var(--demo-text)' }}>{item.title}</h3>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-center mb-2" style={{ color: 'var(--demo-text-muted)' }}>Antes</p>
                  <img src={item.before} alt="Antes" className="w-full aspect-square object-cover rounded-xl" loading="lazy" />
                </div>
                <div>
                  <p className="text-xs text-center mb-2" style={{ color: 'var(--demo-text-muted)' }}>Después</p>
                  <img src={item.after} alt="Después" className="w-full aspect-square object-cover rounded-xl" loading="lazy" />
                </div>
              </div>
            </DemoCard>
          ))}
        </div>
      </DemoSection>

      <DemoSection id="equipo" subtitle="Profesionales" title="Nuestro Equipo">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {team.map((member, i) => (
            <DemoCard key={i} className="text-center">
              <img src={member.image} alt={member.name} className="w-24 h-24 rounded-full object-cover mx-auto mb-4" loading="lazy" />
              <h3 className="font-bold" style={{ color: 'var(--demo-text)' }}>{member.name}</h3>
              <p className="text-sm" style={{ color: 'var(--demo-primary)' }}>{member.role}</p>
              <p className="text-xs mt-1" style={{ color: 'var(--demo-text-muted)' }}>{member.specialty}</p>
            </DemoCard>
          ))}
        </div>
      </DemoSection>

      <DemoSection id="productos" subtitle="Tienda" title="Productos Premium">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {products.map((product, i) => (
            <DemoCard key={i} padding="p-0" className="text-center">
              <img src={product.image} alt={product.name} className="w-full aspect-square object-cover" loading="lazy" />
              <div className="p-4">
                <h3 className="font-semibold" style={{ color: 'var(--demo-text)' }}>{product.name}</h3>
                <p className="font-bold mt-1" style={{ color: 'var(--demo-primary)' }}>{formatPrice(product.price)}</p>
              </div>
            </DemoCard>
          ))}
        </div>
      </DemoSection>

      <DemoSection id="galeria" subtitle="Instagram" title="Galería">
        <DemoGallery images={gallery} />
        <div className="text-center mt-8">
          <DemoButton href={config.instagramUrl} variant="outline">Seguir en Instagram</DemoButton>
        </div>
      </DemoSection>

      <DemoSection subtitle="Opiniones" title="Testimonios">
        <DemoTestimonials items={testimonials} />
      </DemoSection>

      <DemoCTASection
        title="Reserva Tu Experiencia"
        description="Gift Cards disponibles — El regalo perfecto"
        cta={{ label: 'Reservar Turno', onClick: () => setShowBooking(true) }}
        ctaSecondary={{ label: 'Gift Card', onClick: () => setShowGiftCard(true) }}
      />

      <DemoModal isOpen={showBooking} onClose={() => setShowBooking(false)} title="Reservar Turno">
        <DemoForm
          fields={[
            { name: 'name', label: 'Nombre', required: true },
            { name: 'phone', label: 'Teléfono', type: 'tel', required: true },
            { name: 'service', label: 'Servicio', type: 'select', required: true, options: services.map((s) => ({ value: s.id, label: `${s.name} · ${formatPrice(s.price)}` })) },
            { name: 'professional', label: 'Profesional', type: 'select', required: true, options: team.map((person) => ({ value: person.name, label: person.name })) },
            { name: 'date', label: 'Fecha', type: 'date', required: true },
            { name: 'time', label: 'Hora', type: 'select', required: true, options: [{ value: '10:00', label: '10:00' }, { value: '12:00', label: '12:00' }, { value: '14:00', label: '14:00' }, { value: '16:00', label: '16:00' }, { value: '18:00', label: '18:00' }] },
          ]}
          submitLabel="Confirmar Reserva"
        />
      </DemoModal>

      <DemoModal isOpen={showGiftCard} onClose={() => setShowGiftCard(false)} title="Gift Card">
        <DemoForm
          fields={[
            { name: 'amount', label: 'Monto', type: 'select', required: true, options: [{ value: '5000', label: '$5.000' }, { value: '10000', label: '$10.000' }, { value: '20000', label: '$20.000' }, { value: '50000', label: '$50.000' }] },
            { name: 'recipient', label: 'Para (nombre)', required: true },
            { name: 'from', label: 'De (tu nombre)', required: true },
            { name: 'message', label: 'Mensaje', type: 'textarea', placeholder: 'Feliz cumpleaños...' },
          ]}
          submitLabel="Comprar Gift Card"
        />
      </DemoModal>
    </div>
  );
};

export default SalonHome;
