import { useDemoTheme } from '../context/DemoThemeContext';
import { getWhatsAppLink } from '../config/demoConfig';
import { trackDemoCtaClick } from '../../utils/analytics';

const DemoCTA = () => {
  const { theme, demoId } = useDemoTheme();

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 border-t border-white/10 bg-black/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between">
        <p className="text-sm text-white">
          Demostración de {theme.name}. ¿Querés una plataforma como esta para tu negocio?
        </p>
        <a
          href={getWhatsAppLink(theme)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackDemoCtaClick(demoId, theme.rubro)}
          className="inline-flex justify-center rounded-full px-4 py-2 text-sm font-semibold text-white"
          style={{ background: 'var(--demo-primary)' }}
        >
          Solicitar un desarrollo similar
        </a>
      </div>
    </div>
  );
};

export default DemoCTA;
