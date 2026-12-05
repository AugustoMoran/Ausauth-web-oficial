import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Menu,
  X,
  LogIn,
  User,
  FileText,
  Shield,
  Home,
  Layers,
  MonitorPlay,
  Users,
  Mail,
} from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import { whatsappLink } from '../../utils/whatsapp';

const NAV = [
  { to: '/', label: 'Inicio', end: true, icon: Home },
  { to: '/servicios', label: 'Servicios', icon: Layers },
  { to: '/demos', label: 'Demos', icon: MonitorPlay },
  { to: '/nosotros', label: 'Nosotros', icon: Users },
  { to: '/contact', label: 'Contacto', icon: Mail },
];

const Header = () => {
  const { user, isAdmin, isAuthenticated, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const close = () => setOpen(false);

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-[1000] border-b border-white/[0.08] bg-[#090909]/80 backdrop-blur-xl"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Marca */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group" onClick={close}>
          <div className="h-9 w-9 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center p-1 transition-colors group-hover:border-[#F97316]/40">
            <img
              src="/logooficial.png"
              alt="AUSAUTH"
              className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <span className="text-base font-bold tracking-wider text-white">
            AUS<span className="text-[#F97316]">AUTH</span>
          </span>
        </Link>

        {/* Dock central de navegación (Desktop) */}
        <nav
          className="hidden lg:flex items-center gap-1 rounded-full bg-white/[0.03] border border-white/[0.08] p-1"
          aria-label="Principal"
        >
          {NAV.map((item) => {
            const isActive = item.end
              ? location.pathname === item.to
              : location.pathname.startsWith(item.to);

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={`relative px-3.5 py-1.5 text-[13px] rounded-full transition-colors duration-200 ${
                  isActive ? 'text-white font-medium' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="header-nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#1C1C1C] border border-white/10 shadow-sm -z-10"
                  />
                )}
                <span className="relative flex items-center gap-1.5">
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                  )}
                  {item.label}
                </span>
              </NavLink>
            );
          })}
        </nav>

        {/* Acciones derecha (Desktop) */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          {isAuthenticated ? (
            <div className="flex items-center gap-3 text-[13px]">
              <Link
                to="/perfil"
                className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors"
              >
                <User className="w-3.5 h-3.5 text-zinc-400" />
                {user?.nombre || 'Perfil'}
              </Link>
              <Link
                to="/mis-presupuestos"
                className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                Presupuestos
              </Link>
              {isAdmin && (
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1 text-[#F97316] hover:text-orange-400 transition-colors font-medium"
                >
                  <Shield className="w-3.5 h-3.5" />
                  Admin
                </Link>
              )}
              <button
                type="button"
                onClick={logout}
                className="text-zinc-500 hover:text-white transition-colors"
              >
                Salir
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium text-zinc-400 hover:text-white transition-colors"
            >
              <LogIn className="w-3.5 h-3.5" />
              Ingresar
            </Link>
          )}

          {/* Único botón naranja sólido = CTA principal */}
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-full bg-[#F97316] px-4 py-2 text-[13px] font-semibold text-black hover:bg-[#fb923c] transition-all shadow-[0_0_20px_rgba(249,115,22,0.25)]"
          >
            <span>Presupuesto</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>
        </div>

        {/* Botón Menú (Mobile & Tablet) */}
        <button
          type="button"
          className="lg:hidden inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white hover:bg-white/[0.08] active:scale-95 transition-all"
          aria-expanded={open}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? (
            <>
              <X className="w-4 h-4 text-[#F97316]" />
              <span>Cerrar</span>
            </>
          ) : (
            <>
              <Menu className="w-4 h-4 text-zinc-300" />
              <span>Menú</span>
            </>
          )}
        </button>
      </div>

      {/* Drawer móvil limpio */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-white/10 bg-[#0c0c0c]/95 backdrop-blur-xl px-4 py-4"
            aria-label="Móvil"
          >
            <div className="space-y-1">
              {NAV.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={close}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                        isActive
                          ? 'bg-[#F97316]/10 text-white font-medium border border-[#F97316]/30'
                          : 'text-zinc-400 hover:bg-white/[0.04] hover:text-white'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <Icon
                          className={`w-4 h-4 ${
                            isActive ? 'text-[#F97316]' : 'text-zinc-500'
                          }`}
                        />
                        <span>{item.label}</span>
                      </>
                    )}
                  </NavLink>
                );
              })}
            </div>

            <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-2.5">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className="flex items-center justify-center gap-2 rounded-full bg-[#F97316] px-4 py-2.5 text-sm font-semibold text-black shadow-[0_0_20px_rgba(249,115,22,0.2)]"
              >
                <span>Solicitar presupuesto</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <div className="flex items-center justify-between px-2 pt-1 text-xs text-zinc-400">
                {isAuthenticated ? (
                  <>
                    <div className="flex items-center gap-3">
                      <Link to="/perfil" onClick={close} className="hover:text-white">
                        Perfil
                      </Link>
                      <Link to="/mis-presupuestos" onClick={close} className="hover:text-white">
                        Presupuestos
                      </Link>
                      {isAdmin && (
                        <Link to="/admin" onClick={close} className="text-[#F97316]">
                          Admin
                        </Link>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        close();
                      }}
                      className="text-zinc-500 hover:text-white"
                    >
                      Salir
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={close}
                      className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white"
                    >
                      <LogIn className="w-3.5 h-3.5" />
                      Ingresar
                    </Link>
                    <Link to="/registro" onClick={close} className="hover:text-white">
                      Crear cuenta
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;