import { useState } from 'react';
import toast from 'react-hot-toast';
import AdminLayout from '../../components/admin/AdminLayout';
import {
  useChangeUserRoleMutation,
  useDeleteUserMutation,
  useGetUsersListQuery,
  useGetUsersStatsQuery,
} from '../../services/adminUsersApi';

const ROLES = [
  { value: 'admin', label: 'Admin' },
  { value: 'user', label: 'User' },
  { value: 'tecnico', label: 'Técnico' },
  { value: 'gremio', label: 'Gremio' },
  { value: 'despachante', label: 'Despachante' },
];

const AdminUsuarios = () => {
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('');
  const [editing, setEditing] = useState(null);
  const [newRole, setNewRole] = useState('');
  const [deleting, setDeleting] = useState(null);

  const { data = { users: [], total: 0 }, isLoading } = useGetUsersListQuery({ search, role, limit: 50 });
  const { data: stats = {} } = useGetUsersStatsQuery();
  const [changeUserRole, { isLoading: savingRole }] = useChangeUserRoleMutation();
  const [deleteUser, { isLoading: deletingUser }] = useDeleteUserMutation();

  const users = data?.users || [];

  const openEdit = (user) => {
    setEditing(user);
    setNewRole(user.role);
  };

  const saveRole = async () => {
    if (!editing?._id) {
      toast.error('Error: Usuario no identificado');
      return;
    }
    if (!newRole) {
      toast.error('Selecciona un rol');
      return;
    }
    try {
      await changeUserRole({ id: editing._id, newRole }).unwrap();
      toast.success('✅ Rol actualizado');
      setEditing(null);
    } catch (error) {
      toast.error(error?.data?.message || 'Error al cambiar rol');
    }
  };

  const confirmDelete = async () => {
    try {
      await deleteUser(deleting._id).unwrap();
      toast.success('✅ Usuario eliminado');
      setDeleting(null);
    } catch (error) {
      toast.error(error?.data?.message || 'Error al eliminar usuario');
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-100">Gestión de Usuarios</h1>
          <p className="text-gray-500 mt-2">Administra roles y permisos de usuarios</p>
        </div>

        {stats && Object.keys(stats).length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {Object.entries(stats).slice(0, 5).map(([key, value]) => (
              <div key={key} className="bg-gray-900 rounded-lg shadow p-4 text-center">
                <p className="text-gray-500 text-xs font-medium uppercase">{key}</p>
                <p className="text-2xl font-bold text-gray-100 mt-2">{value}</p>
              </div>
            ))}
          </div>
        )}

        <div className="bg-gray-900 rounded-lg shadow p-4">
          <div className="flex gap-4">
            <input
              type="text"
              placeholder="Buscar usuarios..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="flex-1 px-4 py-2 border border-gray-700 rounded-lg bg-gray-800 text-gray-100"
            />
            <select
              value={role}
              onChange={(event) => setRole(event.target.value)}
              className="px-4 py-2 border border-gray-700 rounded-lg bg-gray-800 text-gray-100"
            >
              <option value="">Todos los roles</option>
              {ROLES.map((item) => (
                <option key={item.value} value={item.value}>{item.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="bg-gray-900 rounded-lg shadow">
          {isLoading ? (
            <div className="p-8 text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#1EB6FF] mx-auto" />
              <p className="mt-4">Cargando usuarios...</p>
            </div>
          ) : users.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-800 border-b border-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-300">Nombre</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-300">Email</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-300">Rol</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-300">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {users.map((user) => (
                    <tr key={user._id} className="hover:bg-gray-800 border-b border-gray-700">
                      <td className="px-6 py-4">{user.nombre} {user.apellido}</td>
                      <td className="px-6 py-4">{user.email}</td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-[#1EB6FF]/15 text-[#1EB6FF] rounded-full text-sm">{user.role}</span>
                      </td>
                      <td className="px-6 py-4">
                        <button type="button" onClick={() => openEdit(user)} className="text-[#1EB6FF] hover:text-[#4DC6FF] mr-4 font-medium">
                          Editar
                        </button>
                        <button type="button" onClick={() => setDeleting(user)} className="text-red-400 hover:text-red-300 font-medium">
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-8 text-center text-gray-500">No se encontraron usuarios</div>
          )}
        </div>

        {data?.total > 0 && (
          <p className="text-sm text-gray-600">Mostrando {users.length || 0} de {data.total} usuarios</p>
        )}

        {editing && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-gray-900 rounded-lg shadow-xl max-w-sm w-full mx-4 p-6 border border-gray-700">
              <h3 className="text-lg font-bold text-gray-100 mb-4">Cambiar rol: {editing.nombre} {editing.apellido}</h3>
              <select
                value={newRole}
                onChange={(event) => setNewRole(event.target.value)}
                className="w-full px-4 py-2 border border-gray-700 rounded-lg mb-6 bg-gray-800 text-gray-100"
              >
                {ROLES.map((item) => (
                  <option key={item.value} value={item.value}>{item.label}</option>
                ))}
              </select>
              <div className="flex gap-3">
                <button type="button" onClick={() => setEditing(null)} className="flex-1 px-4 py-2 border border-gray-700 rounded-lg text-gray-300 hover:bg-gray-800">
                  Cancelar
                </button>
                <button type="button" onClick={saveRole} disabled={savingRole} className="flex-1 px-4 py-2 bg-[#1EB6FF] text-[#041018] rounded-lg hover:bg-[#4DC6FF] disabled:bg-gray-400">
                  {savingRole ? 'Guardando...' : 'Guardar'}
                </button>
              </div>
            </div>
          </div>
        )}

        {deleting && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-gray-900 rounded-lg shadow-xl max-w-sm w-full mx-4 p-6 border border-gray-700">
              <h3 className="text-lg font-bold text-gray-100 mb-2">¿Eliminar usuario?</h3>
              <p className="text-gray-400 mb-6">{deleting.nombre} {deleting.apellido} ({deleting.email})</p>
              <div className="flex gap-3">
                <button type="button" onClick={() => setDeleting(null)} className="flex-1 px-4 py-2 border border-gray-700 rounded-lg text-gray-300 hover:bg-gray-800">
                  Cancelar
                </button>
                <button type="button" onClick={confirmDelete} disabled={deletingUser} className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-400">
                  {deletingUser ? 'Eliminando...' : 'Eliminar'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminUsuarios;
