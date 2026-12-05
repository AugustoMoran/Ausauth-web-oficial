import { Component, Suspense, lazy, useCallback, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCurrentUser, selectIsAdmin } from './features/auth/authSlice';
import useAuthInit from './hooks/useAuthInit';
import Layout from './components/layout/Layout';
import ScrollToTop from './components/utils/ScrollToTop';
import Analytics from './components/analytics/Analytics';
import SplashScreen from './components/ui/SplashScreen';

const Home = lazy(() => import('./pages/Home'));
const Projects = lazy(() => import('./pages/Projects'));
const Services = lazy(() => import('./pages/Services'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const Nosotros = lazy(() => import('./pages/Nosotros'));
const Contact = lazy(() => import('./pages/Contact'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Profile = lazy(() => import('./pages/Profile'));
const DownloadsPage = lazy(() => import('./pages/DownloadsPage'));
const NotFound = lazy(() => import('./pages/NotFound'));

const Dashboard = lazy(() => import('./pages/admin/Dashboard'));
const ProjectsAdmin = lazy(() => import('./pages/admin/ProjectsAdmin'));
const CategoriesAdmin = lazy(() => import('./pages/admin/CategoriesAdmin'));
const CloudinaryAdmin = lazy(() => import('./pages/admin/CloudinaryAdmin'));
const PopupAdmin = lazy(() => import('./pages/admin/PopupAdmin'));
const AdminCotizacion = lazy(() => import('./pages/admin/AdminCotizacion'));
const AdminUsuarios = lazy(() => import('./pages/admin/AdminUsuarios'));
const AdminQuotes = lazy(() => import('./pages/admin/AdminQuotes'));
const DownloadsAdmin = lazy(() => import('./pages/admin/DownloadsAdmin'));
const ServicesAdmin = lazy(() => import('./pages/admin/ServicesAdmin'));
const FAQsAdmin = lazy(() => import('./pages/admin/FAQsAdmin'));
const MyQuotes = lazy(() => import('./pages/MyQuotes'));
const DemosIndex = lazy(() => import('./demos/pages/DemosIndex'));

import { demoRoutes } from './demos/DemoRoutes';

const ProtectedRoute = ({ children }) => {
  const user = useSelector(selectCurrentUser);
  const isAuthInitialized = useSelector((state) => state.auth.isAuthInitialized);

  if (!isAuthInitialized) {
    return (
      <div className="flex items-center justify-center min-h-[100vh]">
        <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
      </div>
    );
  }

  return user ? children : <Navigate to="/login" replace />;
};

const AdminRoute = ({ children }) => {
  const isAdmin = useSelector(selectIsAdmin);
  const isAuthInitialized = useSelector((state) => state.auth.isAuthInitialized);

  if (!isAuthInitialized) {
    return (
      <div className="flex items-center justify-center min-h-[100vh]">
        <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
      </div>
    );
  }

  return isAdmin ? children : <Navigate to="/" replace />;
};

const GuestRoute = ({ children }) => {
  const user = useSelector(selectCurrentUser);
  return !user ? children : <Navigate to="/" replace />;
};

const Loading = () => (
  <div className="flex items-center justify-center min-h-[40vh]">
    <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
  </div>
);

const AuthInitializer = () => {
  useAuthInit();
  return null;
};

const splashAlreadySeen = () => {
  try {
    return sessionStorage.getItem('ausauth_splash_seen') === 'true';
  } catch {
    return true;
  }
};

class AppErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    try {
      if (sessionStorage.getItem('ausauth_recovered') === '1') return;
      sessionStorage.setItem('ausauth_recovered', '1');
      localStorage.removeItem('guestCart');
      window.location.reload();
    } catch {
      /* private mode */
    }
  }

  recover = () => {
    try {
      localStorage.clear();
      sessionStorage.clear();
    } catch {
      /* private mode */
    }
    window.location.reload();
  };

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <div style={{ minHeight: '100vh', background: '#090909', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, fontFamily: 'Inter, sans-serif' }}>
        <div style={{ maxWidth: 420 }}>
          <h1 style={{ fontSize: 22, fontWeight: 600 }}>No se pudo mostrar la página</h1>
          <p style={{ color: '#a1a1aa', lineHeight: 1.5 }}>
            Este navegador tiene datos viejos del sitio. Borrarlos y recargar lo deja como en una ventana de incógnito.
          </p>
          <button
            type="button"
            onClick={this.recover}
            style={{ marginTop: 16, background: '#F97316', color: '#000', border: 0, borderRadius: 999, padding: '12px 18px', fontWeight: 600, cursor: 'pointer' }}
          >
            Borrar datos y recargar
          </button>
        </div>
      </div>
    );
  }
}

const App = () => {
  const [showSplash, setShowSplash] = useState(() => !splashAlreadySeen());
  const hideSplash = useCallback(() => setShowSplash(false), []);

  return (
    <AppErrorBoundary>
    <div className="bg-[#090909]">
      {showSplash && <SplashScreen onComplete={hideSplash} />}
      <Suspense fallback={<Loading />}>
        <AuthInitializer />
        <ScrollToTop />
        <Analytics />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/proyectos" element={<Projects />} />
            <Route path="/proyectos/:id" element={<ProjectDetail />} />
            <Route path="/servicios" element={<Services />} />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/demos" element={<DemosIndex />} />

            <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
            <Route path="/registro" element={<GuestRoute><Register /></GuestRoute>} />

            <Route path="/perfil" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/mis-presupuestos" element={<ProtectedRoute><MyQuotes /></ProtectedRoute>} />
            <Route path="/downloads" element={<DownloadsPage />} />
          </Route>

          <Route path="/admin" element={<AdminRoute><Dashboard /></AdminRoute>} />
          <Route path="/admin/proyectos" element={<AdminRoute><ProjectsAdmin /></AdminRoute>} />
          <Route path="/admin/categorias" element={<AdminRoute><CategoriesAdmin /></AdminRoute>} />
          <Route path="/admin/cloudinary" element={<AdminRoute><CloudinaryAdmin /></AdminRoute>} />
          <Route path="/admin/popup" element={<AdminRoute><PopupAdmin /></AdminRoute>} />
          <Route path="/admin/cotizacion" element={<AdminRoute><AdminCotizacion /></AdminRoute>} />
          <Route path="/admin/usuarios" element={<AdminRoute><AdminUsuarios /></AdminRoute>} />
          <Route path="/admin/presupuestos" element={<AdminRoute><AdminQuotes /></AdminRoute>} />
          <Route path="/admin/descargas" element={<AdminRoute><DownloadsAdmin /></AdminRoute>} />
          <Route path="/admin/servicios" element={<AdminRoute><ServicesAdmin /></AdminRoute>} />
          <Route path="/admin/faqs" element={<AdminRoute><FAQsAdmin /></AdminRoute>} />

          {demoRoutes.filter((route) => route.key !== 'demos-index')}

          <Route path="*" element={<Layout><NotFound /></Layout>} />
        </Routes>
      </Suspense>
    </div>
    </AppErrorBoundary>
  );
};

export default App;
