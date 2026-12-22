import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import FloatingButtons from '../ui/FloatingButtons';
import WhatsAppPopup from '../ui/WhatsAppPopup';
import SmoothScrollProvider from '../../experience/providers/SmoothScrollProvider';

const Layout = ({ children }) => {
  return (
    <SmoothScrollProvider>
      <div className="min-h-screen flex flex-col bg-[#05060A] text-white">
        <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[1100] focus:bg-[#1EB6FF] focus:text-[#041018] focus:px-3 focus:py-2">
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido" className="flex-1 pt-16">
          {children ?? <Outlet />}
        </main>
        <Footer />
        <FloatingButtons />
        <WhatsAppPopup />
      </div>
    </SmoothScrollProvider>
  );
};

export default Layout;
