import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import DemoNavbar from '../../shared/DemoNavbar';
import DemoHero from '../../shared/DemoHero';
import DemoSection from '../../shared/DemoSection';
import DemoCard from '../../shared/DemoCard';
import DemoButton from '../../shared/DemoButton';
import DemoCTASection from '../../shared/DemoCTASection';
import { DemoTestimonials, DemoNewsletter } from '../../shared/DemoTestimonials';
import { useDemoCart } from '../../context/DemoCartContext';
import { categories, products, testimonials } from '../../data/ecommerce';

const formatPrice = (n) => `$${n.toLocaleString('es-AR')}`;

const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useDemoCart();

  return (
    <DemoCard padding="p-0" className="group">
      <div className="relative aspect-square overflow-hidden">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
        {product.badge && (
          <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold text-white" style={{ background: 'var(--demo-primary)' }}>
            {product.badge}
          </span>
        )}
        <button
          onClick={() => toggleWishlist(product)}
          className="absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all"
          style={{ background: 'rgba(0,0,0,0.5)', color: isInWishlist(product.id) ? 'var(--demo-primary)' : '#fff' }}
        >
          {isInWishlist(product.id) ? '♥' : '♡'}
        </button>
      </div>
      <div className="p-4">
        <div className="flex items-center gap-1 mb-1">
          <span className="text-xs" style={{ color: 'var(--demo-accent)' }}>★ {product.rating}</span>
          <span className="text-xs" style={{ color: 'var(--demo-text-muted)' }}>({product.reviews})</span>
        </div>
        <h3 className="font-semibold text-sm mb-2" style={{ color: 'var(--demo-text)' }}>{product.name}</h3>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg font-bold" style={{ color: 'var(--demo-primary)' }}>{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-sm line-through" style={{ color: 'var(--demo-text-muted)' }}>{formatPrice(product.originalPrice)}</span>
          )}
        </div>
        <div className="flex gap-2">
          <DemoButton size="sm" onClick={() => addToCart(product)} className="flex-1">Agregar</DemoButton>
          <Link to={`/demos/ecommerce/producto/${product.id}`}>
            <DemoButton size="sm" variant="secondary">Ver</DemoButton>
          </Link>
        </div>
      </div>
    </DemoCard>
  );
};

const EcommerceHome = () => {
  const { count } = useDemoCart();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('featured');

  const navLinks = [
    { label: 'Productos', href: '#productos' },
    { label: 'Categorías', href: '#categorias' },
    { label: 'Opiniones', href: '#opiniones' },
    { label: 'Admin', href: '/demos/ecommerce/admin' },
  ];

  const navActions = [{ label: `🛒 (${count})`, onClick: () => navigate('/demos/ecommerce/carrito') }];

  const filtered = products
    .filter((product) => category === 'all' || product.category === category)
    .filter((product) => product.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      return 0;
    });

  return (
    <div className="pt-[92px]">
      <DemoNavbar links={navLinks} actions={navActions} />

      <DemoHero
        title="Tu Tienda Online Profesional"
        subtitle="ShopPro Demo"
        description="Descubre productos premium con la mejor experiencia de compra. Envíos a todo el país."
        image="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=1080&fit=crop"
        cta={{ label: 'Ver Productos', href: '#productos' }}
        ctaSecondary={{ label: 'Explorar Categorías', href: '#categorias' }}
      />

      <DemoSection id="categorias" subtitle="Explorar" title="Categorías" description="Encuentra lo que buscas">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              onClick={() => { setCategory(cat.id); document.getElementById('productos')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="rounded-2xl p-6 text-center cursor-pointer transition-all hover:scale-105"
              style={{ background: category === cat.id ? 'var(--demo-primary)' : 'var(--demo-bg-card)', border: '1px solid var(--demo-border)', color: category === cat.id ? '#fff' : 'inherit' }}
            >
              <span className="text-3xl mb-2 block">{cat.icon}</span>
              <p className="font-semibold text-sm">{cat.name}</p>
              <p className="text-xs mt-1 opacity-80">{products.filter((product) => product.category === cat.id).length} en esta demo</p>
            </motion.div>
          ))}
        </div>
      </DemoSection>

      <DemoSection id="productos" subtitle="Destacados" title="Productos Populares">
        <div className="mb-8 flex flex-col sm:flex-row gap-3 max-w-3xl mx-auto">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar productos..."
            className="flex-1 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2"
            style={{ background: 'var(--demo-bg-card)', color: 'var(--demo-text)', border: '1px solid var(--demo-border)' }}
          />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-xl px-4 py-3 text-sm"
            style={{ background: 'var(--demo-bg-card)', color: 'var(--demo-text)', border: '1px solid var(--demo-border)' }}
          >
            <option value="featured">Destacados</option>
            <option value="price-asc">Precio menor</option>
            <option value="price-desc">Precio mayor</option>
          </select>
          <button type="button" onClick={() => setCategory('all')} className="rounded-xl px-4 py-3 text-sm" style={{ border: '1px solid var(--demo-border)', color: 'var(--demo-text)' }}>
            Todas
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
        <div className="text-center mt-8">
          <DemoButton variant="outline" onClick={() => setSearch('')}>Ver Todos los Productos</DemoButton>
        </div>
      </DemoSection>

      <DemoSection subtitle="Confianza" title="Lo Que Dicen Nuestros Clientes" id="opiniones">
        <DemoTestimonials items={testimonials} />
      </DemoSection>

      <DemoSection subtitle="Newsletter" title="Recibe Ofertas Exclusivas">
        <DemoNewsletter />
      </DemoSection>

      <DemoCTASection
        title="¿Listo para comprar?"
        description="Envío gratis en compras superiores a $50.000"
        cta={{ label: 'Ver Productos', href: '#productos' }}
      />

      <footer style={{ background: 'var(--demo-bg-card)', borderTop: '1px solid var(--demo-border)' }} className="py-8 text-center">
        <p className="text-sm" style={{ color: 'var(--demo-text-muted)' }}>© 2026 ShopPro Demo — Desarrollado por AusAuth</p>
      </footer>
    </div>
  );
};

export default EcommerceHome;
