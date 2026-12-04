import React, { useState } from 'react';
import { motion } from 'framer-motion';
import DemoNavbar from '../../shared/DemoNavbar';
import DemoHero from '../../shared/DemoHero';
import DemoSection from '../../shared/DemoSection';
import DemoCard from '../../shared/DemoCard';
import DemoButton from '../../shared/DemoButton';
import DemoForm from '../../shared/DemoForm';
import DemoGallery from '../../shared/DemoGallery';
import DemoCTASection from '../../shared/DemoCTASection';
import DemoModal from '../../shared/DemoModal';
import { DemoTestimonials, DemoFAQ, DemoNewsletter } from '../../shared/DemoTestimonials';
import { getWhatsAppLink } from '../../config/demoConfig';
import { useDemoTheme } from '../../context/DemoThemeContext';
import { menuCategories, menuItems, events, testimonials, faqs, gallery } from '../../data/restaurant';

const formatPrice = (n) => `$${n.toLocaleString('es-AR')}`;

const RestaurantHome = () => {
  const { theme } = useDemoTheme();
  const [activeCategory, setActiveCategory] = useState('all');
  const [showReserve, setShowReserve] = useState(false);
  const [dish, setDish] = useState(null);
  const [sampleOrder, setSampleOrder] = useState([]);

  const navLinks = [
    { label: 'Menú', href: '#menu' },
    { label: 'Eventos', href: '#eventos' },
    { label: 'Galería', href: '#galeria' },
    { label: 'Contacto', href: '#contacto' },
  ];

  const filteredMenu = activeCategory === 'all'
    ? menuItems
    : menuItems.filter((m) => m.category === activeCategory);

  const whatsappLink = getWhatsAppLink(theme);

  return (
    <div className="pt-[92px]">
      <DemoNavbar links={navLinks} actions={[{ label: 'Reservar', onClick: () => setShowReserve(true) }]} />

      <DemoHero
        title="Experiencia Gastronómica Única"
        subtitle="La Terraza"
        description="Cocina de autor con ingredientes locales. Un ambiente que transforma cada visita en un momento especial."
        image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&h=1080&fit=crop"
        cta={{ label: 'Ver Menú', href: '#menu' }}
        ctaSecondary={{ label: 'Reservar Mesa', onClick: () => setShowReserve(true) }}
      />

      <DemoSection id="menu" subtitle="Carta" title="Nuestro Menú" description="Platos elaborados con pasión y los mejores ingredientes">
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          <button onClick={() => setActiveCategory('all')} className="px-4 py-2 rounded-full text-sm font-semibold transition-all" style={{ background: activeCategory === 'all' ? 'var(--demo-primary)' : 'var(--demo-bg-card)', color: activeCategory === 'all' ? '#fff' : 'var(--demo-text-muted)', border: '1px solid var(--demo-border)' }}>
            Todos
          </button>
          {menuCategories.map((cat) => (
            <button key={cat.id} onClick={() => setActiveCategory(cat.id)} className="px-4 py-2 rounded-full text-sm font-semibold transition-all" style={{ background: activeCategory === cat.id ? 'var(--demo-primary)' : 'var(--demo-bg-card)', color: activeCategory === cat.id ? '#fff' : 'var(--demo-text-muted)', border: '1px solid var(--demo-border)' }}>
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMenu.map((item, i) => (
            <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
              <DemoCard padding="p-0" className="cursor-pointer" onClick={() => setDish(item)}>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
                  {item.popular && <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold text-white" style={{ background: 'var(--demo-primary)' }}>Popular</span>}
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold" style={{ color: 'var(--demo-text)' }}>{item.name}</h3>
                    <span className="font-bold" style={{ color: 'var(--demo-primary)' }}>{formatPrice(item.price)}</span>
                  </div>
                  <p className="text-sm mb-4" style={{ color: 'var(--demo-text-muted)' }}>{item.description}</p>
                  <DemoButton size="sm" onClick={() => { setSampleOrder((current) => [...current, item]); setDish(item); }}>
                    Sumar al pedido de ejemplo
                  </DemoButton>
                </div>
              </DemoCard>
            </motion.div>
          ))}
        </div>
      </DemoSection>

      <DemoSection subtitle="Horarios" title="Visítanos">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[
            { icon: '🕐', title: 'Horarios', text: 'Mar-Dom: 12:00 - 23:00' },
            { icon: '📍', title: 'Ubicación', text: 'Av. Santa Fe 2500, CABA' },
            { icon: '🍽', title: 'Pedido de ejemplo', text: sampleOrder.length ? `${sampleOrder.length} plato${sampleOrder.length === 1 ? '' : 's'} en esta simulación` : 'Todavía no sumaste platos' },
          ].map((item, i) => (
            <DemoCard key={i} className="text-center">
              <span className="text-3xl mb-3 block">{item.icon}</span>
              <h3 className="font-bold mb-1" style={{ color: 'var(--demo-text)' }}>{item.title}</h3>
              <p className="text-sm" style={{ color: 'var(--demo-text-muted)' }}>{item.text}</p>
            </DemoCard>
          ))}
        </div>
      </DemoSection>

      <DemoSection id="eventos" subtitle="Próximos" title="Eventos Especiales">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {events.map((event, i) => (
            <DemoCard key={i} padding="p-0">
              <img src={event.image} alt={event.title} className="w-full aspect-[3/2] object-cover" loading="lazy" />
              <div className="p-5">
                <span className="text-xs font-semibold" style={{ color: 'var(--demo-primary)' }}>{event.date}</span>
                <h3 className="font-bold mt-1 mb-2" style={{ color: 'var(--demo-text)' }}>{event.title}</h3>
                <p className="text-sm" style={{ color: 'var(--demo-text-muted)' }}>{event.description}</p>
              </div>
            </DemoCard>
          ))}
        </div>
      </DemoSection>

      <DemoSection subtitle="Promociones" title="Ofertas del Mes">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {[
            { title: 'Almuerzo Ejecutivo', discount: '20%', desc: 'Entrada + Principal + Bebida' },
            { title: 'Noche de Parejas', discount: '15%', desc: 'Menú degustación para 2 personas' },
          ].map((promo, i) => (
            <DemoCard key={i} className="text-center">
              <span className="text-4xl font-black" style={{ color: 'var(--demo-primary)' }}>{promo.discount}</span>
              <h3 className="font-bold text-lg mt-2" style={{ color: 'var(--demo-text)' }}>{promo.title}</h3>
              <p className="text-sm mt-1" style={{ color: 'var(--demo-text-muted)' }}>{promo.desc}</p>
            </DemoCard>
          ))}
        </div>
      </DemoSection>

      <DemoSection id="galeria" subtitle="Ambiente" title="Galería">
        <DemoGallery images={gallery} />
      </DemoSection>

      <DemoSection subtitle="Opiniones" title="Lo Que Dicen Nuestros Clientes">
        <DemoTestimonials items={testimonials} />
      </DemoSection>

      <DemoSection subtitle="FAQ" title="Preguntas Frecuentes">
        <DemoFAQ items={faqs} />
      </DemoSection>

      <DemoSection id="contacto" subtitle="Newsletter" title="Recibe Nuestras Novedades">
        <DemoNewsletter />
      </DemoSection>

      <DemoCTASection
        title="Reserva Tu Mesa"
        description="Vive una experiencia gastronómica inolvidable"
        cta={{ label: 'Reservar Ahora', onClick: () => setShowReserve(true) }}
        ctaSecondary={{ label: 'Consultar por WhatsApp', href: whatsappLink }}
      />

      <DemoModal isOpen={dish !== null} onClose={() => setDish(null)} title={dish?.name || 'Plato'}>
        {dish && (
          <div>
            <img src={dish.image} alt="" className="w-full aspect-video object-cover rounded-xl mb-4" />
            <p className="mb-3" style={{ color: 'var(--demo-text-muted)' }}>{dish.description}</p>
            <p className="text-xl font-semibold mb-4" style={{ color: 'var(--demo-primary)' }}>{formatPrice(dish.price)}</p>
            <DemoButton onClick={() => setSampleOrder((current) => [...current, dish])}>Sumar al pedido de ejemplo</DemoButton>
          </div>
        )}
      </DemoModal>

      <DemoModal isOpen={showReserve} onClose={() => setShowReserve(false)} title="Reservar Mesa">
        <DemoForm
          fields={[
            { name: 'name', label: 'Nombre', required: true },
            { name: 'phone', label: 'Teléfono', type: 'tel', required: true },
            { name: 'date', label: 'Fecha', type: 'date', required: true },
            { name: 'guests', label: 'Personas', type: 'select', required: true, options: [{ value: '2', label: '2 personas' }, { value: '4', label: '4 personas' }, { value: '6', label: '6 personas' }, { value: '8+', label: '8+ personas' }] },
            { name: 'notes', label: 'Notas', type: 'textarea', placeholder: 'Alergias, preferencias...' },
          ]}
          submitLabel="Confirmar Reserva"
        />
      </DemoModal>
    </div>
  );
};

export default RestaurantHome;
