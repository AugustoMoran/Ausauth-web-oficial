import AdminLayout from '../../components/admin/AdminLayout';
import { useGetStorageUsageQuery } from '../../services/cartApi';

const CloudinaryAdmin = () => {
  const { data, isLoading, refetch } = useGetStorageUsageQuery();

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold mb-6">Almacenamiento Cloudinary</h1>
      <div className="max-w-lg">
        <div className="card p-6 space-y-5">
          {isLoading ? (
            <div className="animate-pulse space-y-3">
              <div className="h-4 bg-gray-800 rounded w-1/3" />
              <div className="h-6 bg-gray-800 rounded" />
            </div>
          ) : data ? (
            <>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Espacio usado</span>
                  <span className="font-bold">{data.usedMB} MB de {data.limitMB} MB</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full transition-all ${data.alert ? 'bg-red-500' : data.percentage > 60 ? 'bg-primary-400' : 'bg-green-500'}`}
                    style={{ width: `${Math.min(100, data.percentage)}%` }}
                  />
                </div>
                <p className="text-right text-xs text-gray-400 mt-1">{data.percentage}%</p>
              </div>
              {data.alert && (
                <div className="bg-red-900 border border-red-700 rounded-xl p-4 text-red-300 text-sm">
                  ⚠️ El almacenamiento supera el 80%. Considerá eliminar imágenes no utilizadas o ampliar el plan.
                </div>
              )}
              <button type="button" onClick={() => refetch()} className="btn-secondary text-sm w-full">
                Actualizar
              </button>
            </>
          ) : (
            <p className="text-gray-500">No se pudo obtener la información.</p>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default CloudinaryAdmin;
