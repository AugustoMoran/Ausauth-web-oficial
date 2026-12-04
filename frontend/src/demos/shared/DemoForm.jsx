import React, { useState } from 'react';
import DemoButton from './DemoButton';
import { trackFormSubmit } from '../../utils/analytics';

const DemoForm = ({ fields, onSubmit, submitLabel = 'Enviar', className = '', formName = 'demo_form' }) => {
  const [formData, setFormData] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (name, value) => setFormData((prev) => ({ ...prev, [name]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    trackFormSubmit(formName);
    onSubmit?.(formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  if (submitted) {
    return (
      <div className="text-center py-8">
        <div className="text-4xl mb-4">✅</div>
        <p className="text-lg font-semibold" style={{ color: 'var(--demo-text)' }}>Demostración registrada</p>
        <p className="text-sm mt-2" style={{ color: 'var(--demo-text-muted)' }}>No se envió ninguna reserva, pedido ni pago. Es una simulación dentro de esta demo.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-4 ${className}`}>
      {fields.map((field) => (
        <div key={field.name}>
          {field.label && (
            <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--demo-text)' }}>
              {field.label}
            </label>
          )}
          {field.type === 'select' ? (
            <select
              name={field.name}
              value={formData[field.name] || ''}
              onChange={(e) => handleChange(field.name, e.target.value)}
              required={field.required}
              className="w-full rounded-xl px-4 py-3 text-sm transition-all focus:outline-none focus:ring-2"
              style={{ background: 'var(--demo-bg)', color: 'var(--demo-text)', border: '1px solid var(--demo-border)', focusRingColor: 'var(--demo-primary)' }}
            >
              <option value="">Seleccionar...</option>
              {field.options?.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          ) : field.type === 'textarea' ? (
            <textarea
              name={field.name}
              value={formData[field.name] || ''}
              onChange={(e) => handleChange(field.name, e.target.value)}
              required={field.required}
              rows={field.rows || 4}
              placeholder={field.placeholder}
              className="w-full rounded-xl px-4 py-3 text-sm transition-all focus:outline-none focus:ring-2 resize-none"
              style={{ background: 'var(--demo-bg)', color: 'var(--demo-text)', border: '1px solid var(--demo-border)' }}
            />
          ) : (
            <input
              type={field.type || 'text'}
              name={field.name}
              value={formData[field.name] || ''}
              onChange={(e) => handleChange(field.name, e.target.value)}
              required={field.required}
              placeholder={field.placeholder}
              className="w-full rounded-xl px-4 py-3 text-sm transition-all focus:outline-none focus:ring-2"
              style={{ background: 'var(--demo-bg)', color: 'var(--demo-text)', border: '1px solid var(--demo-border)' }}
            />
          )}
        </div>
      ))}
      <DemoButton type="submit" className="w-full">{submitLabel}</DemoButton>
    </form>
  );
};

export default DemoForm;
