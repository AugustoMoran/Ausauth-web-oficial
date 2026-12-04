import React, { useState } from 'react';
import DemoNavbar from '../../shared/DemoNavbar';
import DemoCard from '../../shared/DemoCard';
import DemoButton from '../../shared/DemoButton';
import { products, orders } from '../../data/ecommerce';

const formatPrice = (n) => `$${n.toLocaleString('es-AR')}`;

const statusColors = {
  Entregado: '#22c55e',
  'En camino': '#3b82f6',
  Procesando: '#f59e0b',
  Cancelado: '#ef4444',
};

const EcommerceAdmin = () => {
  const [tab, setTab] = useState('products');
  const [stock, setStock] = useState(() => Object.fromEntries(products.map((product) => [product.id, product.stock])));
  const changeStock = (id, delta) => setStock((current) => ({ ...current, [id]: Math.max(0, (current[id] || 0) + delta) }));

  const tabs = [
    { id: 'products', label: 'Productos' },
    { id: 'orders', label: 'Pedidos' },
    { id: 'stock', label: 'Stock' },
  ];

  return (
    <div className="pt-[92px] min-h-screen" style={{ background: 'var(--demo-bg)' }}>
      <DemoNavbar links={[{ label: 'Tienda', href: '/demos/ecommerce' }]} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold" style={{ color: 'var(--demo-text)' }}>Panel Administrativo</h1>
          <span className="text-sm px-3 py-1 rounded-full" style={{ background: 'var(--demo-primary)', color: '#fff' }}>Demo Admin</span>
        </div>

        <div className="flex gap-2 mb-8">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className="px-4 py-2 rounded-xl text-sm font-semibold transition-all"
              style={{
                background: tab === t.id ? 'var(--demo-primary)' : 'var(--demo-bg-card)',
                color: tab === t.id ? '#fff' : 'var(--demo-text-muted)',
                border: '1px solid var(--demo-border)',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'products' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((p) => (
              <DemoCard key={p.id} padding="p-4">
                <div className="flex items-center gap-4">
                  <img src={p.image} alt={p.name} className="w-16 h-16 rounded-xl object-cover" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-sm" style={{ color: 'var(--demo-text)' }}>{p.name}</h3>
                    <p className="text-sm font-bold" style={{ color: 'var(--demo-primary)' }}>{formatPrice(p.price)}</p>
                    <p className="text-xs" style={{ color: 'var(--demo-text-muted)' }}>Stock: {stock[p.id]}</p>
                  </div>
                  <DemoButton size="sm" variant="secondary">Editar</DemoButton>
                </div>
              </DemoCard>
            ))}
          </div>
        )}

        {tab === 'orders' && (
          <div className="space-y-3">
            {orders.map((o) => (
              <DemoCard key={o.id} padding="p-4">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <p className="font-bold" style={{ color: 'var(--demo-text)' }}>{o.id}</p>
                    <p className="text-sm" style={{ color: 'var(--demo-text-muted)' }}>{o.customer} — {o.date}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-bold" style={{ color: 'var(--demo-primary)' }}>{formatPrice(o.total)}</span>
                    <span className="text-xs px-3 py-1 rounded-full font-semibold" style={{ background: statusColors[o.status] + '20', color: statusColors[o.status] }}>
                      {o.status}
                    </span>
                    <span className="text-xs" style={{ color: 'var(--demo-text-muted)' }}>{o.items} items</span>
                  </div>
                </div>
              </DemoCard>
            ))}
          </div>
        )}

        {tab === 'stock' && (
          <DemoCard>
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: '1px solid var(--demo-border)' }}>
                  <th className="py-3 text-left" style={{ color: 'var(--demo-text-muted)' }}>Producto</th>
                  <th className="py-3 text-center" style={{ color: 'var(--demo-text-muted)' }}>Stock</th>
                  <th className="py-3 text-center" style={{ color: 'var(--demo-text-muted)' }}>Estado</th>
                  <th className="py-3 text-right" style={{ color: 'var(--demo-text-muted)' }}>Acción</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} style={{ borderBottom: '1px solid var(--demo-border)' }}>
                    <td className="py-3" style={{ color: 'var(--demo-text)' }}>{p.name}</td>
                    <td className="py-3 text-center font-bold" style={{ color: 'var(--demo-text)' }}>{stock[p.id]}</td>
                    <td className="py-3 text-center">
                      <span className="text-xs px-2 py-1 rounded-full" style={{ background: stock[p.id] > 20 ? '#22c55e20' : '#f59e0b20', color: stock[p.id] > 20 ? '#22c55e' : '#f59e0b' }}>
                        {stock[p.id] > 20 ? 'OK' : 'Bajo'}
                      </span>
                    </td>
                    <td className="py-3 text-right space-x-2">
                      <button type="button" onClick={() => changeStock(p.id, -1)} className="px-2 py-1 rounded-lg text-sm" style={{ border: '1px solid var(--demo-border)', color: 'var(--demo-text)' }}>−</button>
                      <button type="button" onClick={() => changeStock(p.id, 1)} className="px-2 py-1 rounded-lg text-sm" style={{ border: '1px solid var(--demo-border)', color: 'var(--demo-text)' }}>+</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </DemoCard>
        )}
      </div>
    </div>
  );
};

export default EcommerceAdmin;
