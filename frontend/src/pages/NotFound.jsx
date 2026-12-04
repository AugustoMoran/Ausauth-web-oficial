import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  useEffect(() => {
    document.title = 'Página no encontrada | AUSAUTH';
  }, []);

  return (
    <div className="bg-[#090909] text-white">
      <div className="max-w-xl mx-auto px-4 py-28 text-center">
        <p className="text-sm font-medium text-[#F97316]">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">Esta página no existe</h1>
        <p className="mt-4 text-zinc-400 leading-relaxed">
          El enlace puede estar mal escrito o la página ya no está publicada.
        </p>
        <Link to="/" className="inline-flex mt-8 rounded-full bg-[#F97316] px-6 py-3 text-sm font-semibold text-black">
          Volver al inicio
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
