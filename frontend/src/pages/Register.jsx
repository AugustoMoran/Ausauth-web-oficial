import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useRegisterMutation } from '../services/authApi';
import toast from 'react-hot-toast';
import Seo from '../components/seo/Seo';

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ nombre: '', apellido: '', email: '', password: '', telefono: '' });
  const [register, { isLoading }] = useRegisterMutation();

  const handleChange = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await register(form).unwrap();
      toast.success('Cuenta creada');
      navigate('/');
    } catch (err) {
      toast.error(err?.data?.message || err?.data?.errors?.[0]?.msg || 'No pudimos crear la cuenta');
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 bg-[#090909]">
      <Seo title="Crear cuenta | AUSAUTH" description="Creá una cuenta para ver tus presupuestos en AUSAUTH." path="/registro" />
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#111111] p-8">
        <img src="/logooficial.png" alt="AUSAUTH" className="h-12 w-auto mb-6" />
        <h1 className="text-3xl font-semibold text-white">Crear cuenta</h1>
        <p className="mt-2 text-sm text-zinc-400">Para seguir tus presupuestos. La consulta comercial no necesita registro.</p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-sm text-zinc-300">
              Nombre
              <input name="nombre" required value={form.nombre} onChange={handleChange} className="mt-2 w-full rounded-xl border border-white/10 bg-[#090909] px-4 py-3 text-white outline-none focus:border-[#F97316]" />
            </label>
            <label className="block text-sm text-zinc-300">
              Apellido
              <input name="apellido" required value={form.apellido} onChange={handleChange} className="mt-2 w-full rounded-xl border border-white/10 bg-[#090909] px-4 py-3 text-white outline-none focus:border-[#F97316]" />
            </label>
          </div>
          <label className="block text-sm text-zinc-300">
            Email
            <input type="email" name="email" required autoComplete="email" value={form.email} onChange={handleChange} className="mt-2 w-full rounded-xl border border-white/10 bg-[#090909] px-4 py-3 text-white outline-none focus:border-[#F97316]" />
          </label>
          <label className="block text-sm text-zinc-300">
            Contraseña
            <input type="password" name="password" required autoComplete="new-password" placeholder="Mínimo 6 caracteres" value={form.password} onChange={handleChange} className="mt-2 w-full rounded-xl border border-white/10 bg-[#090909] px-4 py-3 text-white outline-none focus:border-[#F97316]" />
          </label>
          <label className="block text-sm text-zinc-300">
            Teléfono
            <input type="tel" name="telefono" value={form.telefono} onChange={handleChange} className="mt-2 w-full rounded-xl border border-white/10 bg-[#090909] px-4 py-3 text-white outline-none focus:border-[#F97316]" />
          </label>
          <button type="submit" disabled={isLoading} className="w-full rounded-full bg-[#F97316] py-3 text-sm font-semibold text-black disabled:opacity-60">
            {isLoading ? 'Creando cuenta…' : 'Crear cuenta'}
          </button>
        </form>
        <p className="mt-6 text-sm text-zinc-400">
          ¿Ya tenés cuenta? <Link to="/login" className="text-[#F97316]">Ingresar</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
