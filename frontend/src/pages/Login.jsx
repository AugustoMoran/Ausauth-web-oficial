import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLoginMutation } from '../services/authApi';
import toast from 'react-hot-toast';
import Seo from '../components/seo/Seo';

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [login, { isLoading }] = useLoginMutation();

  const handleChange = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const result = await login(form).unwrap();
      toast.success(`Hola, ${result.user.nombre}`);
      navigate('/');
    } catch (err) {
      toast.error(err?.data?.message || 'No pudimos iniciar sesión');
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 bg-[#090909]">
      <Seo title="Ingresar | AUSAUTH" description="Acceso de clientes y administradores de AUSAUTH." path="/login" />
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#111111] p-8">
        <img src="/logooficial.png" alt="AUSAUTH" className="h-12 w-auto mb-6" />
        <h1 className="text-3xl font-semibold text-white">Ingresar</h1>
        <p className="mt-2 text-sm text-zinc-400">Para ver tu perfil y tus presupuestos.</p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <label className="block text-sm text-zinc-300">
            Email
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border border-white/10 bg-[#090909] px-4 py-3 text-white outline-none focus:border-[#F97316]"
            />
          </label>
          <label className="block text-sm text-zinc-300">
            Contraseña
            <input
              type="password"
              name="password"
              required
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border border-white/10 bg-[#090909] px-4 py-3 text-white outline-none focus:border-[#F97316]"
            />
          </label>
          <button type="submit" disabled={isLoading} className="w-full rounded-full bg-[#F97316] py-3 text-sm font-semibold text-black disabled:opacity-60">
            {isLoading ? 'Ingresando…' : 'Ingresar'}
          </button>
        </form>
        <p className="mt-6 text-sm text-zinc-400">
          ¿No tenés cuenta? <Link to="/registro" className="text-[#F97316]">Crear cuenta</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
