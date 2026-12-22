import toast from 'react-hot-toast';
import {
  useDeleteQuoteMutation,
  useSendQuoteMutation,
  useUpdateQuoteStatusMutation,
} from '../../services/quotesApi';

const getToken = () => sessionStorage.getItem('quoteToken') || sessionStorage.getItem('_auth_token');

const QuoteCard = ({ quote, isAdmin = false, onDeleteSuccess }) => {
  const [sendQuote, { isLoading: sending }] = useSendQuoteMutation();
  const [updateQuoteStatus] = useUpdateQuoteStatusMutation();
  const [deleteQuote, { isLoading: deleting }] = useDeleteQuoteMutation();

  const handleSend = async () => {
    try {
      await sendQuote(quote._id).unwrap();
      toast.success('Presupuesto enviado por email');
    } catch (error) {
      toast.error(error?.data?.message || 'Error al enviar');
    }
  };

  const handlePdf = async () => {
    try {
      const token = getToken();
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers.Authorization = `Bearer ${token}`;
      const apiUrl = import.meta.env.VITE_API_URL || 'https://ausauth-web-oficial.onrender.com/api';
      const response = await fetch(`${apiUrl}/quotes/${quote._id}/pdf`, {
        method: 'GET',
        headers,
        credentials: 'include',
      });
      if (!response.ok) throw new Error('Error al descargar PDF');
      const payload = await response.json();
      if (!payload.success || !payload.pdf) throw new Error('Respuesta inválida del servidor');
      const binary = atob(payload.pdf);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
      const blob = new Blob([bytes], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = payload.filename || `presupuesto-${quote.numero}.pdf`;
      document.body.appendChild(link);
      link.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(link);
      toast.success('PDF descargado correctamente');
    } catch (error) {
      toast.error('Error al descargar PDF');
      console.error('PDF download error:', error);
    }
  };

  const handleAccept = async () => {
    try {
      await updateQuoteStatus({ id: quote._id, estado: 'aceptado' }).unwrap();
      toast.success('Presupuesto aceptado');
    } catch {
      toast.error('Error al aceptar');
    }
  };

  const handleReject = async () => {
    try {
      await updateQuoteStatus({ id: quote._id, estado: 'rechazado' }).unwrap();
      toast.success('Presupuesto rechazado');
    } catch {
      toast.error('Error al rechazar');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('¿Eliminar este presupuesto? Esta acción no se puede deshacer.')) return;
    try {
      await deleteQuote(quote._id).unwrap();
      toast.success('Presupuesto eliminado');
      onDeleteSuccess?.();
    } catch (error) {
      toast.error(error?.data?.message || 'Error al eliminar');
    }
  };

  return (
    <div className="flex gap-2 justify-center">
      {isAdmin ? (
        <>
          {['borrador', 'enviado'].includes(quote.estado) && (
            <button
              type="button"
              onClick={handleDelete}
              disabled={deleting}
              className="bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white px-3 py-1 rounded text-sm transition"
            >
              {deleting ? 'Eliminando...' : '🗑️ Eliminar'}
            </button>
          )}
          {quote.estado === 'borrador' && (
            <button
              type="button"
              onClick={handleSend}
              disabled={sending}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-3 py-1 rounded text-sm transition"
            >
              {sending ? 'Enviando...' : '📧 Enviar'}
            </button>
          )}
          <button
            type="button"
            onClick={handlePdf}
            className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm inline-block transition"
          >
            📄 PDF
          </button>
        </>
      ) : (
        <>
          <button
            type="button"
            onClick={handlePdf}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm transition"
          >
            📄 Descargar PDF
          </button>
          {quote.estado === 'enviado' && (
            <>
              <button
                type="button"
                onClick={handleAccept}
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm transition"
              >
                ✅ Aceptar
              </button>
              <button
                type="button"
                onClick={handleReject}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm transition"
              >
                ❌ Rechazar
              </button>
            </>
          )}
        </>
      )}
    </div>
  );
};

export default QuoteCard;
