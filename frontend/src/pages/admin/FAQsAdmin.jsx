import { useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import {
  useCreateFAQMutation,
  useDeleteFAQMutation,
  useGetFAQsQuery,
  useUpdateFAQMutation,
} from '../../services/faqApi';
import toast from 'react-hot-toast';
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineQuestionMarkCircle } from 'react-icons/hi';

const EMPTY = { pregunta: '', respuesta: '', categoria: 'General', orden: 0 };

const FAQsAdmin = () => {
  const { data: faqs = [], refetch } = useGetFAQsQuery();
  const [createFAQ] = useCreateFAQMutation();
  const [updateFAQ] = useUpdateFAQMutation();
  const [deleteFAQ] = useDeleteFAQMutation();
  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  const items = Array.isArray(faqs) ? faqs : faqs?.faqs || [];

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      if (editing) {
        await updateFAQ({ id: editing, ...form }).unwrap();
        toast.success('Pregunta actualizada');
      } else {
        await createFAQ(form).unwrap();
        toast.success('Pregunta creada');
      }
      setForm(EMPTY);
      setEditing(null);
      setShowForm(false);
      refetch();
    } catch {
      toast.error('Error al guardar');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (faq) => {
    setEditing(faq._id);
    setForm({
      pregunta: faq.pregunta,
      respuesta: faq.respuesta,
      categoria: faq.categoria || 'General',
      orden: faq.orden || 0,
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Eliminar esta FAQ?')) return;
    try {
      await deleteFAQ(id).unwrap();
      toast.success('Eliminada');
    } catch {
      toast.error('Error al eliminar');
    }
  };

  return (
    <AdminLayout title="Gestión de FAQs">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-xl font-bold text-white">Preguntas Frecuentes</h2>
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setForm(EMPTY);
            setShowForm(true);
          }}
          className="flex items-center gap-2 bg-[#1EB6FF] hover:bg-[#4DC6FF] text-[#041018] px-6 py-2 rounded-xl font-bold transition-all"
        >
          <HiOutlinePlus size={20} /> Nueva Pregunta
        </button>
      </div>

      <div className="space-y-4">
        {items.map((faq) => (
          <div key={faq._id} className="bg-zinc-900 border border-white/5 p-6 rounded-2xl flex items-start gap-6 group">
            <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center flex-shrink-0 text-gray-500">
              <HiOutlineQuestionMarkCircle size={24} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#1EB6FF] bg-[#1EB6FF]/10 px-2 py-0.5 rounded-md">
                  {faq.categoria}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-600">Orden: {faq.orden}</span>
              </div>
              <h3 className="font-bold text-lg text-white mb-2">{faq.pregunta}</h3>
              <p className="text-gray-400 text-sm">{faq.respuesta}</p>
            </div>
            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button type="button" onClick={() => handleEdit(faq)} className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400">
                <HiOutlinePencil />
              </button>
              <button type="button" onClick={() => handleDelete(faq._id)} className="p-2 bg-red-500/10 hover:bg-red-500/20 rounded-lg text-red-400">
                <HiOutlineTrash />
              </button>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="bg-zinc-900 border border-white/10 w-full max-w-lg rounded-3xl p-8 relative my-auto">
            <h2 className="text-2xl font-bold mb-6">{editing ? 'Editar FAQ' : 'Nueva FAQ'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">Pregunta</label>
                <input
                  type="text"
                  required
                  value={form.pregunta}
                  onChange={(event) => setForm({ ...form, pregunta: event.target.value })}
                  className="w-full bg-black border border-white/10 rounded-xl px-4 py-2 focus:ring-2 focus:ring-[#1EB6FF] outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">Respuesta</label>
                <textarea
                  rows="4"
                  required
                  value={form.respuesta}
                  onChange={(event) => setForm({ ...form, respuesta: event.target.value })}
                  className="w-full bg-black border border-white/10 rounded-xl px-4 py-2 focus:ring-2 focus:ring-[#1EB6FF] outline-none resize-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">Categoría</label>
                  <input
                    type="text"
                    value={form.categoria}
                    onChange={(event) => setForm({ ...form, categoria: event.target.value })}
                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-2 focus:ring-2 focus:ring-[#1EB6FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">Orden</label>
                  <input
                    type="number"
                    value={form.orden}
                    onChange={(event) => setForm({ ...form, orden: Number(event.target.value) })}
                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-2 focus:ring-2 focus:ring-[#1EB6FF]"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-8">
                <button type="button" onClick={() => setShowForm(false)} className="px-6 py-2 text-gray-400 font-bold">
                  Cancelar
                </button>
                <button type="submit" disabled={saving} className="bg-[#1EB6FF] hover:bg-[#4DC6FF] text-[#041018] px-10 py-2 rounded-xl font-bold disabled:opacity-50">
                  {saving ? 'Guardando...' : 'Guardar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default FAQsAdmin;
