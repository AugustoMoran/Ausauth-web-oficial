import { HiOutlineDownload } from 'react-icons/hi';
import { useGetDownloadsQuery } from '../services/downloadApi';
import Seo from '../components/seo/Seo';

const DownloadsPage = () => {
  const { data: downloads = [], isLoading, error } = useGetDownloadsQuery();

  return (
    <div className="min-h-screen bg-[#05060A] pt-16 pb-24 text-white">
      <Seo
        title="Recursos | AUSAUTH"
        description="Recursos y documentos técnicos de AUSAUTH."
        path="/downloads"
      />
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="mb-12">
          <p className="text-sm text-[#1EB6FF] mb-3">Recursos</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight">Centro de descargas</h1>
          <p className="mt-4 text-zinc-400 text-lg">Accedé a recursos y documentos técnicos.</p>
        </div>
        {isLoading && (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-[#1EB6FF]" />
          </div>
        )}
        {error && (
          <div className="bg-red-900/20 border border-red-700 text-red-400 px-6 py-4 rounded-lg text-center">
            Error al cargar las descargas
          </div>
        )}
        {!isLoading && downloads.length === 0 && (
          <div className="text-center py-12">
            <HiOutlineDownload size={48} className="mx-auto text-gray-600 mb-4" />
            <p className="text-gray-400">No hay descargas disponibles en este momento</p>
          </div>
        )}
        {!isLoading && downloads.length > 0 && (
          <div className="space-y-3">
            {downloads.map((item) => (
              <a
                key={item._id}
                href={item.enlace}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 bg-[#101218] border border-white/10 rounded-2xl hover:border-[#1EB6FF]/50 transition-all group"
              >
                <div className="flex items-center gap-3 flex-1">
                  <HiOutlineDownload size={24} className="text-[#1EB6FF] flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-white group-hover:text-[#1EB6FF] transition-colors">{item.titulo}</h3>
                    {item.descripcion && <p className="text-zinc-400 text-sm">{item.descripcion}</p>}
                  </div>
                </div>
                <div className="text-[#1EB6FF] group-hover:translate-x-1 transition-transform flex-shrink-0 ml-4">→</div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DownloadsPage;
