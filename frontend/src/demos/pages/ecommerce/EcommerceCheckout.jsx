import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import DemoNavbar from '../../shared/DemoNavbar';
import DemoButton from '../../shared/DemoButton';
import DemoCard from '../../shared/DemoCard';
import DemoForm from '../../shared/DemoForm';
import { useDemoCart } from '../../context/DemoCartContext';

const formatPrice = (n) => `$${n.toLocaleString('es-AR')}`;

const EcommerceCheckout = () => {
  const { items, total, clearCart } = useDemoCart();
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);

  const confirmOrder = () => {
    setDone(true);
    clearCart();
  };

  if (done) {
    return (
      <div className="pt-[92px] min-h-screen flex items-center justify-center" style={{ background: 'var(--demo-bg)' }}>
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center p-8">
          <span className="text-6xl mb-4 block">✅</span>
          <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--demo-text)' }}>¡Pedido Confirmado!</h2>
          <p className="mb-8" style={{ color: 'var(--demo-text-muted)' }}>Esta es una demo — no se procesó ningún pago real.</p>
          <Link to="/demos/ecommerce">
            <DemoButton>Volver a la Tienda</DemoButton>
          </Link>
        </motion.div>
      </div>
    );
  }

  const fields =
    step === 1
      ? [
          { name: 'name', label: 'Nombre completo', required: true },
          { name: 'email', label: 'Email', type: 'email', required: true },
          { name: 'phone', label: 'Teléfono', type: 'tel', required: true },
        ]
      : step === 2
        ? [
            { name: 'address', label: 'Dirección', required: true },
            { name: 'city', label: 'Ciudad', required: true },
            { name: 'zip', label: 'Código Postal', required: true },
          ]
        : [];

  return (
    <div className="pt-[92px] min-h-screen" style={{ background: 'var(--demo-bg)' }}>
      <DemoNavbar links={[{ label: 'Carrito', href: '/demos/ecommerce/carrito' }]} />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8" style={{ color: 'var(--demo-text)' }}>Checkout</h1>
        <div className="flex gap-2 mb-8">
          {[1, 2, 3].map((value) => (
            <div
              key={value}
              className="flex-1 h-2 rounded-full transition-all"
              style={{ background: step >= value ? 'var(--demo-primary)' : 'var(--demo-border)' }}
            />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {step < 3 ? (
              <DemoCard>
                <h2 className="text-xl font-bold mb-6" style={{ color: 'var(--demo-text)' }}>
                  {step === 1 ? 'Datos Personales' : 'Dirección de Envío'}
                </h2>
                <DemoForm key={step} fields={fields} submitLabel="Continuar" onSubmit={() => setStep(step + 1)} />
              </DemoCard>
            ) : (
              <DemoCard>
                <h2 className="text-xl font-bold mb-6" style={{ color: 'var(--demo-text)' }}>Método de Pago</h2>
                <div className="space-y-3 mb-6">
                  {['Mercado Pago', 'Tarjeta de Crédito', 'Transferencia'].map((method) => (
                    <div
                      key={method}
                      className="flex items-center gap-3 p-4 rounded-xl cursor-pointer"
                      style={{ border: '2px solid var(--demo-primary)', background: 'var(--demo-bg)' }}
                    >
                      <div className="w-5 h-5 rounded-full" style={{ background: 'var(--demo-primary)' }} />
                      <span className="font-semibold" style={{ color: 'var(--demo-text)' }}>{method}</span>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl p-4 mb-6 flex items-center gap-3" style={{ background: 'var(--demo-bg)', border: '1px solid var(--demo-border)' }}>
                  <span className="text-2xl">🔒</span>
                  <p className="text-sm" style={{ color: 'var(--demo-text-muted)' }}>
                    Demo — No se procesará ningún pago real. Integración visual con Mercado Pago.
                  </p>
                </div>
                <DemoButton onClick={confirmOrder} size="lg" className="w-full">
                  Confirmar Pedido — {formatPrice(total)}
                </DemoButton>
              </DemoCard>
            )}
          </div>
          <DemoCard>
            <h3 className="font-bold mb-4" style={{ color: 'var(--demo-text)' }}>Resumen</h3>
            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm mb-2">
                <span style={{ color: 'var(--demo-text-muted)' }}>{item.name} x{item.quantity}</span>
                <span style={{ color: 'var(--demo-text)' }}>{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
            <div className="mt-4 pt-4 flex justify-between font-bold" style={{ borderTop: '1px solid var(--demo-border)' }}>
              <span style={{ color: 'var(--demo-text)' }}>Total</span>
              <span style={{ color: 'var(--demo-primary)' }}>{formatPrice(total)}</span>
            </div>
          </DemoCard>
        </div>
      </div>
    </div>
  );
};

export default EcommerceCheckout;
