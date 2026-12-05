import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { whatsappLink } from '../../utils/whatsapp';

const NAV = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/servicios', label: 'Servicios' },
  { to: '/demos', label: 'Demos', end: true },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/contact', label: 'Contacto' },
];

const DEMOS = [
  { to: '/demos', label: 'Todas las demos', end: true },
  { to: '/demos/ecommerce', label: 'Tienda online' },
  { to: '/demos/restaurant', label: 'Restaurante' },
  { to: '/demos/realestate', label: 'Inmobiliaria' },
  { to: '/demos/salon', label: 'Estética' },
  { to: '/demos/gym', label: 'Gimnasio' },
];

const desktopLink = ({ isActive }) =>
  `text-sm transition-colors ${isActive ? 'text-white' : 'text-zinc-400 hover:text-white'}`;

const stripLink = ({ isActive }) =>
  `flex items-center justify-center min-h-9 rounded-full px-1 text-[12px] font-medium ${
    isActive ? 'bg-[#F97316] text-black' : 'bg-white/5 text-zinc-200'
  }`;

const Header = () => {
  const { user, isAdmin, isAuthenticated, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const close = () => setOpen(false);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className={`fixed top-0 inset-x-0 border-b border-white/10 bg-[#090909]/95 backdrop-blur-md ${open ? 'z-[11000]' : 'z-[1000]'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-3">
        <Link to="/" className="flex items-center gap-2.5 shrink-0 min-w-0" onClick={close}>
          <img src="/logooficial.png" alt="AUSAUTH" className="h-9 w-9 object-contain" />
          <span className="text-sm font-semibold tracking-wide text-white">
            AUS<span className="text-[#F97316]">AUTH</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 flex-1" aria-label="Principal">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={desktopLink}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3 ml-auto">
          {isAuthenticated ? (
            <div className="flex items-center gap-3 text-sm">
              <Link to="/perfil" className="text-zinc-300 hover:text-white">{user?.nombre || 'Perfil'}</Link>
              <Link to="/mis-presupuestos" className="text-zinc-400 hover:text-white">Presupuestos</Link>
              {isAdmin && <Link to="/admin" className="text-[#F97316] hover:text-white">Admin</Link>}
              <button type="button" onClick={logout} className="text-zinc-500 hover:text-white">Salir</button>
            </div>
          ) : (
            <Link to="/login" className="text-sm text-zinc-400 hover:text-white">Ingresar</Link>
          )}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full bg-[#F97316] px-4 py-2 text-sm font-semibold text-black hover:bg-[#fb923c] transition-colors"
          >
            Solicitar presupuesto
          </a>
        </div>

        <button
          type="button"
          className="lg:hidden ml-auto h-11 px-3 inline-flex items-center gap-2 rounded-full border border-white/15 text-sm font-medium text-white"
          aria-expanded={open}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Cerrar' : 'Menú'}
        </button>
      </div>

      <nav className="lg:hidden border-t border-white/10" aria-label="Secciones">
        <div className="grid grid-cols-5 gap-1.5 px-3 py-2">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={stripLink}>
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>

      {open && createPortal(
        <div className="lg:hidden fixed inset-x-0 bottom-0 top-[7.5rem] z-[10500] bg-[#090909] overflow-y-auto">
          <nav className="px-4 pt-4 pb-28" aria-label="Menú">
            <p className="px-2 text-xs font-medium text-zinc-500">Sitio</p>
            <div className="mt-2">
              {NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={close}
                  className="flex items-center min-h-12 rounded-xl px-3 text-lg text-white active:bg-white/5"
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink to="/proyectos" onClick={close} className="flex items-center min-h-12 rounded-xl px-3 text-lg text-white active:bg-white/5">
                Proyectos
              </NavLink>
            </div>

            <p className="mt-6 px-2 text-xs font-medium text-zinc-500">Demos</p>
            <div className="mt-2">
              {DEMOS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={close}
                  className="flex items-center min-h-12 rounded-xl px-3 text-base text-zinc-200 active:bg-white/5"
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="mt-6 flex items-center justify-center min-h-12 rounded-full bg-[#F97316] px-4 text-base font-semibold text-black"
            >
              Solicitar presupuesto
            </a>

            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 px-2 text-base text-zinc-300">
              {isAuthenticated ? (
                <>
                  <Link to="/perfil" onClick={close} className="min-h-11 inline-flex items-center">Perfil</Link>
                  <Link to="/mis-presupuestos" onClick={close} className="min-h-11 inline-flex items-center">Presupuestos</Link>
                  {isAdmin && <Link to="/admin" onClick={close} className="min-h-11 inline-flex items-center">Admin</Link>}
                  <button type="button" onClick={() => { logout(); close(); }} className="min-h-11">Salir</button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={close} className="min-h-11 inline-flex items-center">Ingresar</Link>
                  <Link to="/registro" onClick={close} className="min-h-11 inline-flex items-center">Crear cuenta</Link>
                </>
              )}
            </div>
          </nav>
        </div>,
        document.body
      )}
    </header>
  );
};

export default Header;
