import { useState } from 'react';
import toast from 'react-hot-toast';
import AdminLayout from '../../components/admin/AdminLayout';
import {
  useCreateCategoryMutation,
  useDeleteCategoryMutation,
  useGetCategoriesQuery,
  useUpdateCategoryMutation,
} from '../../services/productsApi';
import { useUploadImageMutation } from '../../services/cartApi';
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlinePhotograph, HiX } from 'react-icons/hi';

const EMPTY = { nombre: '', descripcion: '', imagen: null };

const CategoriesAdmin = () => {
  const { data, isLoading } = useGetCategoriesQuery();
  const categories = Array.isArray(data) ? data : data?.categories || [];
  const [createCategory] = useCreateCategoryMutation();
  const [updateCategory] = useUpdateCategoryMutation();
  const [deleteCategory] = useDeleteCategoryMutation();
  const [uploadImage] = useUploadImageMutation();

  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleFile = (event) => {
    const next = event.target.files?.[0];
    if (!next) return;
    setFile(next);
    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result);
    reader.readAsDataURL(next);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      let imagen = form.imagen;
      let imagenPublicId = form.imagenPublicId || null;
      if (file) {
        const payload = new FormData();
        payload.append('image', file);
        const uploaded = await uploadImage(payload).unwrap();
        imagen = uploaded.url;
        imagenPublicId = uploaded.publicId;
      }
      const body = { nombre: form.nombre, descripcion: form.descripcion, imagen, imagenPublicId };
      if (editing) {
        await updateCategory({ id: editing, ...body }).unwrap();
        toast.success('Categoría actualizada');
      } else {
        await createCategory(body).unwrap();
        toast.success('Categoría creada');
      }
      setForm(EMPTY);
      setEditing(null);
      setShowForm(false);
      setFile(null);
      setPreview(null);
    } catch (error) {
      toast.error(error?.data?.message || 'Error');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (category) => {
    setForm({
      nombre: category.nombre,
      descripcion: category.descripcion || '',
      imagen: category.imagen || null,
      imagenPublicId: category.imagenPublicId || null,
    });
    setPreview(category.imagen || null);
    setEditing(category._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Eliminar categoría?')) return;
    try {
      await deleteCategory(id).unwrap();
      toast.success('Eliminada');
    } catch {
      toast.error('Error');
    }
  };

  const clearImage = () => {
    setFile(null);
    setPreview(null);
    setForm({ ...form, imagen: null, imagenPublicId: null });
  };

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Categorías</h1>
        <button
          type="button"
          onClick={() => {
            setShowForm(true);
            setEditing(null);
            setForm(EMPTY);
            setFile(null);
            setPreview(null);
          }}
          className="btn-primary flex items-center gap-2"
        >
          <HiOutlinePlus size={16} /> Nueva categoría
        </button>
      </div>

      {showForm && (
        <div className="card p-6 mb-6 max-w-lg">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">{editing ? 'Editar categoría' : 'Nueva categoría'}</h2>
            <button type="button" onClick={() => setShowForm(false)}>
              <HiX size={18} />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Nombre</label>
              <input type="text" value={form.nombre} onChange={(event) => setForm({ ...form, nombre: event.target.value })} className="input-field" required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Descripción</label>
              <input type="text" value={form.descripcion} onChange={(event) => setForm({ ...form, descripcion: event.target.value })} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Imagen (opcional)</label>
              <div className="flex gap-3">
                <label className="flex-1 border-2 border-dashed border-gray-600 rounded-lg p-4 cursor-pointer hover:border-primary-400 transition-colors">
                  <div className="flex flex-col items-center">
                    <HiOutlinePhotograph size={24} className="text-gray-400 mb-2" />
                    <span className="text-sm text-gray-400">Subir imagen</span>
                  </div>
                  <input type="file" accept="image/*" onChange={handleFile} className="hidden" disabled={saving} />
                </label>
                {preview && (
                  <div className="relative">
                    <img src={preview} alt="Preview" className="w-20 h-20 object-cover rounded-lg" />
                    <button type="button" onClick={clearImage} disabled={saving} className="absolute -top-2 -right-2 bg-red-500 rounded-full p-1 text-white hover:bg-red-600 disabled:opacity-50">
                      <HiX size={16} />
                    </button>
                  </div>
                )}
              </div>
            </div>
            <div className="flex gap-3">
              <button type="submit" disabled={saving} className="btn-primary disabled:opacity-50">
                {saving ? 'Guardando...' : editing ? 'Guardar' : 'Crear'}
              </button>
              <button type="button" onClick={() => setShowForm(false)} disabled={saving} className="btn-secondary disabled:opacity-50">
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {isLoading
          ? Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="card p-4 animate-pulse">
                <div className="h-4 bg-gray-800 rounded w-1/2 mb-2" />
                <div className="h-3 bg-gray-800 rounded" />
              </div>
            ))
          : categories.map((category) => (
              <div key={category._id} className="card p-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-primary-900 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                  {category.imagen ? (
                    <img src={category.imagen} alt={category.nombre} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-primary-400 text-lg">📁</span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{category.nombre}</p>
                  {category.descripcion && <p className="text-xs text-gray-400 truncate">{category.descripcion}</p>}
                </div>
                <div className="flex gap-1">
                  <button type="button" onClick={() => handleEdit(category)} className="p-1.5 rounded-lg hover:bg-gray-800 text-gray-400">
                    <HiOutlinePencil size={14} />
                  </button>
                  <button type="button" onClick={() => handleDelete(category._id)} className="p-1.5 rounded-lg hover:bg-gray-800 text-red-400">
                    <HiOutlineTrash size={14} />
                  </button>
                </div>
              </div>
            ))}
      </div>
    </AdminLayout>
  );
};

export default CategoriesAdmin;
