import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { whatsappLink } from '../../utils/whatsapp';

const NAV = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/servicios', label: 'Servicios' },
  { to: '/demos', label: 'Demos' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/contact', label: 'Contacto' },
];

const linkClass = ({ isActive }) =>
  `text-sm transition-colors ${isActive ? 'text-white' : 'text-zinc-400 hover:text-white'}`;

const Header = () => {
  const { user, isAdmin, isAuthenticated, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="fixed top-0 inset-x-0 z-[1000] border-b border-white/10 bg-[#090909]/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-6">
        <Link to="/" className="flex items-center gap-3 shrink-0" onClick={close}>
          <img src="/logooficial.png" alt="AUSAUTH" className="h-9 w-auto object-contain" />
          <span className="hidden sm:block text-sm font-semibold tracking-wide text-white">
            AUS<span className="text-[#F97316]">AUTH</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 flex-1" aria-label="Principal">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3 ml-auto">
          {isAuthenticated ? (
            <div className="flex items-center gap-3 text-sm">
              <Link to="/perfil" className="text-zinc-300 hover:text-white">
                {user?.nombre || 'Perfil'}
              </Link>
              <Link to="/mis-presupuestos" className="text-zinc-400 hover:text-white">
                Presupuestos
              </Link>
              {isAdmin && (
                <Link to="/admin" className="text-[#F97316] hover:text-white">
                  Admin
                </Link>
              )}
              <button type="button" onClick={logout} className="text-zinc-500 hover:text-white">
                Salir
              </button>
            </div>
          ) : (
            <Link to="/login" className="text-sm text-zinc-400 hover:text-white">
              Ingresar
            </Link>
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
          className="lg:hidden ml-auto h-10 w-10 inline-flex items-center justify-center rounded-lg border border-white/10 text-white"
          aria-expanded={open}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="flex flex-col gap-1.5" aria-hidden="true">
            <span className="block h-px w-4 bg-white" />
            <span className="block h-px w-4 bg-white" />
            <span className="block h-px w-4 bg-white" />
          </span>
        </button>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-white/10 bg-[#111111] px-4 py-4 space-y-1" aria-label="Móvil">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={close}
              className="block rounded-lg px-3 py-3 text-base text-zinc-200 hover:bg-white/5"
            >
              {item.label}
            </NavLink>
          ))}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className="mt-3 flex items-center justify-center rounded-full bg-[#F97316] px-4 py-3 text-sm font-semibold text-black"
          >
            Solicitar presupuesto
          </a>
          <div className="pt-3 flex flex-wrap gap-4 px-3 text-sm text-zinc-400">
            {isAuthenticated ? (
              <>
                <Link to="/perfil" onClick={close}>Perfil</Link>
                <Link to="/mis-presupuestos" onClick={close}>Presupuestos</Link>
                {isAdmin && <Link to="/admin" onClick={close}>Admin</Link>}
                <button type="button" onClick={() => { logout(); close(); }}>Salir</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={close}>Ingresar</Link>
                <Link to="/registro" onClick={close}>Crear cuenta</Link>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
