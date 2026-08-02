import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import DemoNavbar from '../../shared/DemoNavbar';
import DemoButton from '../../shared/DemoButton';
import DemoCard from '../../shared/DemoCard';
import { useDemoCart } from '../../context/DemoCartContext';
import { products } from '../../data/ecommerce';

const formatPrice = (n) => `$${n.toLocaleString('es-AR')}`;

const EcommerceCart = () => {
  const { items, removeFromCart, updateQuantity, total, clearCart } = useDemoCart();

  if (items.length === 0) {
    return (
      <div className="pt-[92px] min-h-screen flex items-center justify-center" style={{ background: 'var(--demo-bg)' }}>
        <DemoNavbar links={[{ label: 'Tienda', href: '/demos/ecommerce' }]} />
        <div className="text-center py-20">
          <span className="text-6xl mb-4 block">🛒</span>
          <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--demo-text)' }}>Tu carrito está vacío</h2>
          <Link to="/demos/ecommerce"><DemoButton>Explorar Productos</DemoButton></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-[92px] min-h-screen" style={{ background: 'var(--demo-bg)' }}>
      <DemoNavbar links={[{ label: 'Tienda', href: '/demos/ecommerce' }]} />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8" style={{ color: 'var(--demo-text)' }}>Mi Carrito ({items.length})</h1>

        <div className="space-y-4 mb-8">
          {items.map((item) => (
            <motion.div
              key={item.id}
              layout
              className="flex items-center gap-4 p-4 rounded-2xl"
              style={{ background: 'var(--demo-bg-card)', border: '1px solid var(--demo-border)' }}
            >
              <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover" />
              <div className="flex-1">
                <h3 className="font-semibold" style={{ color: 'var(--demo-text)' }}>{item.name}</h3>
                <p className="text-sm font-bold" style={{ color: 'var(--demo-primary)' }}>{formatPrice(item.price)}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ border: '1px solid var(--demo-border)', color: 'var(--demo-text)' }}>−</button>
                <span className="font-semibold w-8 text-center" style={{ color: 'var(--demo-text)' }}>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ border: '1px solid var(--demo-border)', color: 'var(--demo-text)' }}>+</button>
              </div>
              <p className="font-bold" style={{ color: 'var(--demo-text)' }}>{formatPrice(item.price * item.quantity)}</p>
              <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-300">✕</button>
            </motion.div>
          ))}
        </div>

        <DemoCard>
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg" style={{ color: 'var(--demo-text-muted)' }}>Subtotal</span>
            <span className="text-2xl font-bold" style={{ color: 'var(--demo-primary)' }}>{formatPrice(total)}</span>
          </div>
          <p className="text-sm mb-6" style={{ color: 'var(--demo-text-muted)' }}>Envío calculado en checkout</p>
          <div className="flex gap-3">
            <Link to="/demos/ecommerce/checkout" className="flex-1">
              <DemoButton className="w-full" size="lg">Ir al Checkout</DemoButton>
            </Link>
            <DemoButton variant="secondary" onClick={clearCart}>Vaciar</DemoButton>
          </div>
        </DemoCard>
      </div>
    </div>
  );
};

export default EcommerceCart;
