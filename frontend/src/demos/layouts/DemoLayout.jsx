import React from 'react';
import { Outlet } from 'react-router-dom';
import { DemoThemeProvider } from '../context/DemoThemeContext';
import DemoBadge from '../shared/DemoBadge';
import DemoCTA from '../shared/DemoCTA';
import DemoWhatsApp from '../shared/DemoWhatsApp';

const DemoLayout = ({ demoId, whatsappMessage }) => (
  <DemoThemeProvider demoId={demoId}>
    <div className="min-h-screen" style={{ background: 'var(--demo-bg)', color: 'var(--demo-text)' }}>
      <DemoBadge />
      <Outlet />
      <DemoCTA />
      <DemoWhatsApp message={whatsappMessage} />
    </div>
  </DemoThemeProvider>
);

export default DemoLayout;
