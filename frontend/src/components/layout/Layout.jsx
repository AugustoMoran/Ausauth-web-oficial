import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import FloatingButtons from '../ui/FloatingButtons';
import WhatsAppPopup from '../ui/WhatsAppPopup';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#090909] text-white">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[1100] focus:bg-[#F97316] focus:text-black focus:px-3 focus:py-2">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido" className="flex-1 pt-[7.5rem] lg:pt-16">
        {children ?? <Outlet />}
      </main>
      <Footer />
      <FloatingButtons />
      <WhatsAppPopup />
    </div>
  );
};

export default Layout;
