import { useState } from 'react';
import config from '../config/app';
import Seo from '../components/seo/Seo';
import { whatsappLink } from '../utils/whatsapp';

const Contact = () => {
  const [form, setForm] = useState({ nombre: '', empresa: '', mensaje: '' });

  const onChange = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const message = [
    'Hola, llegué a través de la web de AUSAUTH y quisiera consultar por un desarrollo digital.',
    form.nombre ? `Nombre: ${form.nombre}` : '',
    form.empresa ? `Empresa: ${form.empresa}` : '',
    form.mensaje ? `Necesidad: ${form.mensaje}` : '',
  ].filter(Boolean).join('\n');

  return (
    <div className="bg-[#090909] text-white">
      <Seo
        title="Contacto | AUSAUTH"
        description="Pedí un presupuesto por WhatsApp o Instagram. Contanos qué necesita tu negocio."
        path="/contact"
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 grid lg:grid-cols-2 gap-12">
        <div>
          <p className="text-sm text-[#F97316] mb-3">Contacto</p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">Contanos la necesidad del negocio</h1>
          <p className="mt-5 text-lg text-zinc-400 leading-relaxed">
            No hace falta una cuenta. El mensaje se abre en WhatsApp para que podamos responder la consulta.
          </p>
          <div className="mt-8 space-y-3 text-sm">
            <a className="block text-white hover:text-[#F97316]" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              WhatsApp +54 9 11 6839-3582
            </a>
            <a className="block text-white hover:text-[#F97316]" href={config.instagramUrl} target="_blank" rel="noopener noreferrer">
              Instagram @ausauth.dev
            </a>
          </div>
        </div>

        <form
          className="rounded-3xl border border-white/10 bg-[#111111] p-6 sm:p-8 space-y-5"
          onSubmit={(event) => {
            event.preventDefault();
            window.open(whatsappLink(message), '_blank', 'noopener,noreferrer');
          }}
        >
          <label className="block text-sm">
            <span className="text-zinc-300">Nombre</span>
            <input
              required
              name="nombre"
              value={form.nombre}
              onChange={onChange}
              className="mt-2 w-full rounded-xl border border-white/10 bg-[#090909] px-4 py-3 text-white outline-none focus:border-[#F97316]"
            />
          </label>
          <label className="block text-sm">
            <span className="text-zinc-300">Empresa o comercio</span>
            <input
              name="empresa"
              value={form.empresa}
              onChange={onChange}
              className="mt-2 w-full rounded-xl border border-white/10 bg-[#090909] px-4 py-3 text-white outline-none focus:border-[#F97316]"
            />
          </label>
          <label className="block text-sm">
            <span className="text-zinc-300">Qué necesitás resolver</span>
            <textarea
              required
              name="mensaje"
              rows={5}
              value={form.mensaje}
              onChange={onChange}
              className="mt-2 w-full rounded-xl border border-white/10 bg-[#090909] px-4 py-3 text-white outline-none focus:border-[#F97316]"
            />
          </label>
          <button type="submit" className="w-full rounded-full bg-[#F97316] py-3 text-sm font-semibold text-black">
            Enviar consulta por WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
