import { useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import {
  useCreateDownloadMutation,
  useDeleteDownloadMutation,
  useGetDownloadsQuery,
  useUpdateDownloadMutation,
} from '../../services/downloadApi';
import toast from 'react-hot-toast';
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash } from 'react-icons/hi';

const EMPTY = { titulo: '', enlace: '', descripcion: '', isActive: true, orden: 0 };

const DownloadsAdmin = () => {
  const { data: downloads = [], isLoading } = useGetDownloadsQuery();
  const [createDownload] = useCreateDownloadMutation();
  const [updateDownload] = useUpdateDownloadMutation();
  const [deleteDownload] = useDeleteDownloadMutation();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);

  const items = Array.isArray(downloads) ? downloads : downloads?.downloads || [];

  const reset = () => {
    setForm(EMPTY);
    setEditing(null);
    setShowForm(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.titulo.trim() || !form.enlace.trim()) {
      toast.error('Título y enlace son requeridos');
      return;
    }
    let enlace = form.enlace.trim();
    if (!enlace.startsWith('http://') && !enlace.startsWith('https://')) enlace = `https://${enlace}`;
    try {
      const payload = { ...form, enlace };
      if (editing) {
        await updateDownload({ id: editing, ...payload }).unwrap();
        toast.success('Descarga actualizada');
      } else {
        await createDownload(payload).unwrap();
        toast.success('Descarga creada');
      }
      reset();
    } catch (error) {
      toast.error(error?.data?.message || 'Error al guardar descarga');
    }
  };

  const handleEdit = (item) => {
    setForm({
      titulo: item.titulo || '',
      enlace: item.enlace || '',
      descripcion: item.descripcion || '',
      isActive: item.isActive ?? true,
      orden: item.orden || 0,
    });
    setEditing(item._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Eliminar esta descarga?')) return;
    try {
      await deleteDownload(id).unwrap();
      toast.success('Descarga eliminada');
    } catch {
      toast.error('Error al eliminar descarga');
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">Gestión de Descargas</h1>
          <button
            type="button"
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#1EB6FF] text-white px-4 py-2 rounded-lg hover:from-[#1D4ED8] hover:to-[#0B8FE0] transition-all"
          >
            <HiOutlinePlus size={20} />
            Nueva Descarga
          </button>
        </div>

        {showForm && (
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
            <h2 className="text-xl font-bold text-white mb-4">{editing ? 'Editar Descarga' : 'Nueva Descarga'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Título *</label>
                  <input
                    type="text"
                    value={form.titulo}
                    onChange={(event) => setForm({ ...form, titulo: event.target.value })}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-[#1EB6FF] focus:border-transparent"
                    placeholder="Ej: Catálogo de productos"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Orden</label>
                  <input
                    type="number"
                    value={form.orden}
                    onChange={(event) => setForm({ ...form, orden: parseInt(event.target.value, 10) || 0 })}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-[#1EB6FF] focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Enlace *</label>
                <input
                  type="text"
                  value={form.enlace}
                  onChange={(event) => setForm({ ...form, enlace: event.target.value })}
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-[#1EB6FF] focus:border-transparent"
                  placeholder="Ej: https://ejemplo.com/archivo.pdf"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Descripción (opcional)</label>
                <textarea
                  value={form.descripcion}
                  onChange={(event) => setForm({ ...form, descripcion: event.target.value })}
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-[#1EB6FF] focus:border-transparent"
                  placeholder="Descripción corta de la descarga"
                  rows={3}
                />
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={form.isActive}
                  onChange={(event) => setForm({ ...form, isActive: event.target.checked })}
                  className="w-4 h-4 text-[#1EB6FF] rounded"
                />
                <label htmlFor="isActive" className="ml-2 text-sm text-gray-300">Activo</label>
              </div>
              <div className="flex gap-4 pt-4">
                <button type="submit" className="flex-1 bg-[#1EB6FF] text-[#041018] font-semibold py-2 rounded-lg hover:bg-[#4DC6FF] transition-all">
                  {editing ? 'Actualizar' : 'Crear'}
                </button>
                <button type="button" onClick={reset} className="flex-1 bg-gray-700 text-gray-300 font-semibold py-2 rounded-lg hover:bg-gray-600 transition-all">
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        )}

        {isLoading && (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-[#1EB6FF]" />
          </div>
        )}

        {!isLoading && items.length > 0 && (
          <div className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-900 border-b border-gray-700">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Título</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Descripción</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Orden</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Estado</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {items.map((item) => (
                  <tr key={item._id} className="hover:bg-gray-700/50 transition-colors">
                    <td className="px-6 py-4 text-white font-medium">{item.titulo}</td>
                    <td className="px-6 py-4 text-gray-400 text-sm truncate">{item.descripcion || '—'}</td>
                    <td className="px-6 py-4 text-gray-400 text-sm">{item.orden}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${item.isActive ? 'bg-green-900/30 text-green-400' : 'bg-red-900/30 text-red-400'}`}>
                        {item.isActive ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                    <td className="px-6 py-4 flex gap-3">
                      <button type="button" onClick={() => handleEdit(item)} className="text-[#1EB6FF] hover:text-[#4DC6FF] transition-colors" title="Editar">
                        <HiOutlinePencil size={18} />
                      </button>
                      <button type="button" onClick={() => handleDelete(item._id)} className="text-red-400 hover:text-red-300 transition-colors" title="Eliminar">
                        <HiOutlineTrash size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!isLoading && items.length === 0 && (
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-8 text-center">
            <p className="text-gray-400 mb-4">No hay descargas registradas</p>
            <button type="button" onClick={() => setShowForm(true)} className="inline-flex items-center gap-2 bg-[#1EB6FF] text-[#041018] px-4 py-2 rounded-lg hover:bg-[#4DC6FF] transition-all">
              <HiOutlinePlus size={18} />
              Crear primera descarga
            </button>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default DownloadsAdmin;
