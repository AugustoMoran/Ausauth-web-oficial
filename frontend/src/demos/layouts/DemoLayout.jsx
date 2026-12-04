import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { DemoThemeProvider, useDemoTheme } from '../context/DemoThemeContext';
import DemoBadge from '../shared/DemoBadge';
import DemoCTA from '../shared/DemoCTA';
import DemoWhatsApp from '../shared/DemoWhatsApp';
import Seo from '../../components/seo/Seo';

const DemoSeo = () => {
  const { theme } = useDemoTheme();
  const { pathname } = useLocation();
  return (
    <Seo
      title={`${theme.name} | Demostración AUSAUTH`}
      description={`Demostración ficticia de ${theme.name}. No es un cliente de AUSAUTH.`}
      path={pathname}
    />
  );
};

const DemoLayout = ({ demoId, whatsappMessage }) => (
  <DemoThemeProvider demoId={demoId}>
    <div className="min-h-screen pb-28" style={{ background: 'var(--demo-bg)', color: 'var(--demo-text)' }}>
      <DemoSeo />
      <DemoBadge />
      <Outlet />
      <DemoCTA />
      <DemoWhatsApp message={whatsappMessage} />
    </div>
  </DemoThemeProvider>
);

export default DemoLayout;
