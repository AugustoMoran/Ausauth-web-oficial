import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import DemoNavbar from '../../shared/DemoNavbar';
import DemoButton from '../../shared/DemoButton';
import DemoCard from '../../shared/DemoCard';
import { useDemoCart } from '../../context/DemoCartContext';
import { products } from '../../data/ecommerce';

const formatPrice = (n) => `$${n.toLocaleString('es-AR')}`;

const EcommerceProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id)) || products[0];
  const { addToCart, toggleWishlist, isInWishlist } = useDemoCart();
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [variant, setVariant] = useState('Estándar');
  const extraImages = {
    electronics: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&h=600&fit=crop',
    fashion: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop',
    sports: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&h=600&fit=crop',
    home: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600&h=600&fit=crop',
    beauty: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600&h=600&fit=crop',
    tech: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=600&fit=crop',
  };
  const gallery = [product.image, extraImages[product.category], ...(product.gallery || [])].filter(Boolean);
  const variants = product.variants || (product.category === 'fashion' ? ['S', 'M', 'L'] : product.category === 'sports' ? ['40', '41', '42'] : ['Estándar', 'Negro', 'Blanco']);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="pt-[92px] min-h-screen" style={{ background: 'var(--demo-bg)' }}>
      <DemoNavbar links={[{ label: 'Volver', href: '/demos/ecommerce' }]} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="rounded-2xl overflow-hidden aspect-square" style={{ background: 'var(--demo-bg-card)' }}>
              <img src={gallery[activeImage] || product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
            {gallery.length > 1 && (
              <div className="flex gap-2 mt-3">
                {gallery.map((src, index) => (
                  <button key={src + index} type="button" onClick={() => setActiveImage(index)} className="w-16 h-16 rounded-lg overflow-hidden border" style={{ borderColor: activeImage === index ? 'var(--demo-primary)' : 'var(--demo-border)' }}>
                    <img src={src} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            {product.badge && (
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold text-white mb-4" style={{ background: 'var(--demo-primary)' }}>
                {product.badge}
              </span>
            )}
            <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--demo-text)' }}>{product.name}</h1>
            <div className="flex items-center gap-2 mb-4">
              <span style={{ color: 'var(--demo-accent)' }}>★ {product.rating}</span>
              <span className="text-sm" style={{ color: 'var(--demo-text-muted)' }}>({product.reviews} opiniones)</span>
            </div>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-bold" style={{ color: 'var(--demo-primary)' }}>{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <span className="text-lg line-through" style={{ color: 'var(--demo-text-muted)' }}>{formatPrice(product.originalPrice)}</span>
              )}
            </div>
            <p className="mb-6" style={{ color: 'var(--demo-text-muted)' }}>{product.description}</p>
            <div className="flex flex-wrap gap-2 mb-6">
              {variants.map((option) => (
                <button key={option} type="button" onClick={() => setVariant(option)} className="px-3 py-2 rounded-lg text-sm" style={{ background: variant === option ? 'var(--demo-primary)' : 'transparent', color: variant === option ? '#fff' : 'var(--demo-text)', border: '1px solid var(--demo-border)' }}>
                  {option}
                </button>
              ))}
            </div>

            <ul className="space-y-2 mb-6">
              {product.features?.map((f, i) => (
                <li key={i} className="flex items-center gap-2 text-sm" style={{ color: 'var(--demo-text)' }}>
                  <span style={{ color: 'var(--demo-primary)' }}>✓</span> {f}
                </li>
              ))}
            </ul>

            <p className="text-sm mb-4" style={{ color: product.stock > 10 ? '#22c55e' : '#f59e0b' }}>
              {product.stock > 10 ? '✓ En stock' : `⚠ Solo ${product.stock} disponibles`}
            </p>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center rounded-xl" style={{ border: '1px solid var(--demo-border)' }}>
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-2" style={{ color: 'var(--demo-text)' }}>−</button>
                <span className="px-4 py-2 font-semibold" style={{ color: 'var(--demo-text)' }}>{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="px-4 py-2" style={{ color: 'var(--demo-text)' }}>+</button>
              </div>
              <DemoButton onClick={() => addToCart({ ...product, id: `${product.id}-${variant}`, name: `${product.name} · ${variant}` }, qty)} size="lg" className="flex-1">Agregar al carrito</DemoButton>
              <button
                onClick={() => toggleWishlist(product)}
                className="w-12 h-12 rounded-xl flex items-center justify-center text-xl"
                style={{ border: '1px solid var(--demo-border)', color: isInWishlist(product.id) ? 'var(--demo-primary)' : 'var(--demo-text-muted)' }}
              >
                {isInWishlist(product.id) ? '♥' : '♡'}
              </button>
            </div>

            <div className="rounded-xl p-4 flex items-center gap-3" style={{ background: 'var(--demo-bg-card)', border: '1px solid var(--demo-border)' }}>
              <img src="https://http2.mlstatic.com/frontend-assets/ui-navigation/5.19.1/mercadolibre/logo__large_plus.png" alt="Mercado Pago" className="h-8" />
              <div>
                <p className="text-sm font-semibold" style={{ color: 'var(--demo-text)' }}>Pago seguro con Mercado Pago</p>
                <p className="text-xs" style={{ color: 'var(--demo-text-muted)' }}>Cuotas sin interés disponibles</p>
              </div>
            </div>
          </motion.div>
        </div>

        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold mb-8" style={{ color: 'var(--demo-text)' }}>Productos Relacionados</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => (
                <Link key={p.id} to={`/demos/ecommerce/producto/${p.id}`}>
                  <DemoCard padding="p-0">
                    <img src={p.image} alt={p.name} className="w-full aspect-square object-cover" loading="lazy" />
                    <div className="p-3">
                      <p className="text-sm font-semibold" style={{ color: 'var(--demo-text)' }}>{p.name}</p>
                      <p className="text-sm font-bold" style={{ color: 'var(--demo-primary)' }}>{formatPrice(p.price)}</p>
                    </div>
                  </DemoCard>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EcommerceProductDetail;
