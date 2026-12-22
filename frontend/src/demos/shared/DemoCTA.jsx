import { useDemoTheme } from '../context/DemoThemeContext';
import { getWhatsAppLink } from '../config/demoConfig';
import { trackDemoCtaClick } from '../../utils/analytics';

const DemoCTA = () => {
  const { theme, demoId } = useDemoTheme();

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 border-t border-white/10 bg-[#05060A]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-white">
          Demostración de {theme.name}. ¿Querés una plataforma como esta para tu negocio?
        </p>
        <a
          href={getWhatsAppLink(theme)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackDemoCtaClick(demoId, theme.rubro)}
          className="inline-flex justify-center rounded-full px-4 py-2 text-sm font-semibold text-white shadow-[0_0_20px_rgba(30,182,255,0.18)]"
          style={{ background: 'var(--demo-primary)' }}
        >
          Solicitar un desarrollo similar
        </a>
      </div>
    </div>
  );
};

export default DemoCTA;
