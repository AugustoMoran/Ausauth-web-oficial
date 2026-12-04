import React, { useState } from 'react';
import { motion } from 'framer-motion';
import DemoNavbar from '../../shared/DemoNavbar';
import DemoHero from '../../shared/DemoHero';
import DemoSection from '../../shared/DemoSection';
import DemoCard from '../../shared/DemoCard';
import DemoButton from '../../shared/DemoButton';
import DemoForm from '../../shared/DemoForm';
import DemoModal from '../../shared/DemoModal';
import DemoCTASection from '../../shared/DemoCTASection';
import { DemoTestimonials } from '../../shared/DemoTestimonials';
import { getWhatsAppLink } from '../../config/demoConfig';
import { useDemoTheme } from '../../context/DemoThemeContext';
import { properties, team, blogPosts, testimonials } from '../../data/realestate';

const formatPrice = (p) => `${p.currency} $${p.price.toLocaleString()}`;

const RealestateHome = () => {
  const { theme } = useDemoTheme();
  const [typeFilter, setTypeFilter] = useState('all');
  const [searchLocation, setSearchLocation] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [showCredit, setShowCredit] = useState(false);
  const [creditAmount, setCreditAmount] = useState(200000);
  const [creditYears, setCreditYears] = useState(20);

  const navLinks = [
    { label: 'Propiedades', href: '#propiedades' },
    { label: 'Equipo', href: '#equipo' },
    { label: 'Blog', href: '#blog' },
    { label: 'Contacto', href: '#contacto' },
  ];

  const filtered = properties.filter((p) => {
    if (typeFilter !== 'all' && p.type !== typeFilter) return false;
    if (searchLocation && !`${p.location} ${p.title}`.toLowerCase().includes(searchLocation.toLowerCase())) return false;
    if (maxPrice && p.type === 'venta' && p.price > Number(maxPrice)) return false;
    return true;
  });

  const monthlyPayment = ((creditAmount * 0.08 / 12) * Math.pow(1 + 0.08/12, creditYears * 12)) / (Math.pow(1 + 0.08/12, creditYears * 12) - 1);

  return (
    <div className="pt-[92px]">
      <DemoNavbar links={navLinks} actions={[{ label: 'Simular Crédito', onClick: () => setShowCredit(true) }]} />

      <DemoHero
        title="Encuentra Tu Propiedad Ideal"
        subtitle="PropiedadPlus"
        description="Ejemplo de portal con búsqueda, filtros y fichas. Los inmuebles y el equipo son ficticios."
        image="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920&h=1080&fit=crop"
        cta={{ label: 'Ver Propiedades', href: '#propiedades' }}
        ctaSecondary={{ label: 'Simular Crédito', onClick: () => setShowCredit(true) }}
      />

      <DemoSection id="propiedades" subtitle="Buscador" title="Propiedades Destacadas">
        <div className="flex flex-col sm:flex-row gap-4 mb-8 max-w-3xl mx-auto">
          <input
            type="search"
            value={searchLocation}
            onChange={(e) => setSearchLocation(e.target.value)}
            placeholder="Buscar por ubicación..."
            className="flex-1 rounded-xl px-4 py-3 text-sm focus:outline-none"
            style={{ background: 'var(--demo-bg-card)', color: 'var(--demo-text)', border: '1px solid var(--demo-border)' }}
          />
          <select value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="rounded-xl px-4 py-3 text-sm" style={{ background: 'var(--demo-bg-card)', color: 'var(--demo-text)', border: '1px solid var(--demo-border)' }}>
            <option value="">Precio de venta</option>
            <option value="150000">Hasta USD 150.000</option>
            <option value="300000">Hasta USD 300.000</option>
            <option value="500000">Hasta USD 500.000</option>
          </select>
          <div className="flex gap-2">
            {['all', 'venta', 'alquiler'].map((t) => (
              <button key={t} onClick={() => setTypeFilter(t)} className="px-4 py-2 rounded-xl text-sm font-semibold" style={{ background: typeFilter === t ? 'var(--demo-primary)' : 'var(--demo-bg-card)', color: typeFilter === t ? '#fff' : 'var(--demo-text-muted)', border: '1px solid var(--demo-border)' }}>
                {t === 'all' ? 'Todos' : t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((prop, i) => (
            <motion.div key={prop.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
              <DemoCard padding="p-0" onClick={() => setSelectedProperty(prop)} className="cursor-pointer">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={prop.image} alt={prop.title} className="w-full h-full object-cover" loading="lazy" />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold text-white" style={{ background: prop.type === 'venta' ? 'var(--demo-primary)' : 'var(--demo-secondary)' }}>
                    {prop.type}
                  </span>
                  {prop.featured && <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold text-white bg-yellow-500">⭐ Destacada</span>}
                </div>
                <div className="p-5">
                  <h3 className="font-bold mb-1" style={{ color: 'var(--demo-text)' }}>{prop.title}</h3>
                  <p className="text-sm mb-3" style={{ color: 'var(--demo-text-muted)' }}>📍 {prop.location}</p>
                  <div className="flex gap-4 text-xs mb-3" style={{ color: 'var(--demo-text-muted)' }}>
                    {prop.beds > 0 && <span>🛏 {prop.beds}</span>}
                    {prop.baths > 0 && <span>🚿 {prop.baths}</span>}
                    <span>📐 {prop.area}m²</span>
                    {prop.parking > 0 && <span>🚗 {prop.parking}</span>}
                  </div>
                  <p className="text-xl font-bold" style={{ color: 'var(--demo-primary)' }}>{formatPrice(prop)}</p>
                </div>
              </DemoCard>
            </motion.div>
          ))}
        </div>
      </DemoSection>

      <DemoSection id="equipo" subtitle="Profesionales" title="Nuestro Equipo">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {team.map((member, i) => (
            <DemoCard key={i} className="text-center">
              <img src={member.image} alt={member.name} className="w-24 h-24 rounded-full object-cover mx-auto mb-4" loading="lazy" />
              <h3 className="font-bold" style={{ color: 'var(--demo-text)' }}>{member.name}</h3>
              <p className="text-sm mb-3" style={{ color: 'var(--demo-primary)' }}>{member.role}</p>
              <DemoButton size="sm" href={getWhatsAppLink(theme, 'equipo demo')} trackSource="realestate_team">
                Solicitar info
              </DemoButton>
            </DemoCard>
          ))}
        </div>
      </DemoSection>

      <DemoSection id="blog" subtitle="Blog" title="Últimas Noticias">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogPosts.map((post, i) => (
            <DemoCard key={i} padding="p-0">
              <img src={post.image} alt={post.title} className="w-full aspect-[3/2] object-cover" loading="lazy" />
              <div className="p-5">
                <span className="text-xs" style={{ color: 'var(--demo-primary)' }}>{post.date}</span>
                <h3 className="font-bold mt-1 mb-2" style={{ color: 'var(--demo-text)' }}>{post.title}</h3>
                <p className="text-sm" style={{ color: 'var(--demo-text-muted)' }}>{post.excerpt}</p>
              </div>
            </DemoCard>
          ))}
        </div>
      </DemoSection>

      <DemoSection subtitle="Confianza" title="Testimonios">
        <DemoTestimonials items={testimonials} />
      </DemoSection>

      <DemoSection id="contacto" subtitle="Contacto" title="Consulta con un Asesor">
        <div className="max-w-lg mx-auto">
          <DemoForm
            fields={[
              { name: 'name', label: 'Nombre', required: true },
              { name: 'email', label: 'Email', type: 'email', required: true },
              { name: 'phone', label: 'Teléfono', type: 'tel', required: true },
              { name: 'interest', label: 'Interés', type: 'select', options: [{ value: 'venta', label: 'Comprar' }, { value: 'alquiler', label: 'Alquilar' }, { value: 'vender', label: 'Vender mi propiedad' }] },
              { name: 'message', label: 'Mensaje', type: 'textarea' },
            ]}
            submitLabel="Enviar Consulta"
          />
        </div>
      </DemoSection>

      <DemoCTASection
        title="¿Buscas tu próxima propiedad?"
        description="Más de 500 opciones disponibles con asesoramiento personalizado"
        cta={{ label: 'Ver Propiedades', href: '#propiedades' }}
        ctaSecondary={{ label: 'Simular Crédito', onClick: () => setShowCredit(true) }}
      />

      <DemoModal isOpen={selectedProperty !== null} onClose={() => setSelectedProperty(null)} title={selectedProperty?.title} size="lg">
        {selectedProperty && (
          <div>
            <img src={selectedProperty.image} alt="" className="w-full aspect-video object-cover rounded-xl mb-4" />
            <p className="mb-4" style={{ color: 'var(--demo-text-muted)' }}>{selectedProperty.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {selectedProperty.amenities?.map((a) => (
                <span key={a} className="text-xs px-3 py-1 rounded-full" style={{ background: 'var(--demo-bg)', color: 'var(--demo-text)', border: '1px solid var(--demo-border)' }}>{a}</span>
              ))}
            </div>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold" style={{ color: 'var(--demo-primary)' }}>{formatPrice(selectedProperty)}</span>
              <DemoButton href={getWhatsAppLink(theme, `propiedad ejemplo — ${selectedProperty.title}`)} trackSource="realestate_property">
                Solicitar info
              </DemoButton>
            </div>
          </div>
        )}
      </DemoModal>

      <DemoModal isOpen={showCredit} onClose={() => setShowCredit(false)} title="Simulador de Crédito">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium block mb-2" style={{ color: 'var(--demo-text)' }}>Monto: USD {creditAmount.toLocaleString()}</label>
            <input type="range" min={50000} max={500000} step={10000} value={creditAmount} onChange={(e) => setCreditAmount(Number(e.target.value))} className="w-full" />
          </div>
          <div>
            <label className="text-sm font-medium block mb-2" style={{ color: 'var(--demo-text)' }}>Plazo: {creditYears} años</label>
            <input type="range" min={5} max={30} step={1} value={creditYears} onChange={(e) => setCreditYears(Number(e.target.value))} className="w-full" />
          </div>
          <div className="rounded-xl p-6 text-center" style={{ background: 'var(--demo-bg)' }}>
            <p className="text-sm mb-2" style={{ color: 'var(--demo-text-muted)' }}>Cuota mensual estimada</p>
            <p className="text-3xl font-bold" style={{ color: 'var(--demo-primary)' }}>USD ${monthlyPayment.toFixed(0)}</p>
            <p className="text-xs mt-2" style={{ color: 'var(--demo-text-muted)' }}>Tasa estimada 8% anual. Consulta condiciones reales.</p>
          </div>
        </div>
      </DemoModal>
    </div>
  );
};

export default RealestateHome;
