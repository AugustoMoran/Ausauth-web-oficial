import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import toast from 'react-hot-toast';
import AdminLayout from '../../components/admin/AdminLayout';
import QuoteCard from '../../components/quotes/QuoteCard';
import { useGetProductsQuery } from '../../services/productsApi';
import { useGetUsersListQuery } from '../../services/adminUsersApi';
import { useCreateQuoteMutation, useGetAllQuotesQuery, useUpdateQuoteMutation } from '../../services/quotesApi';
import { useGetExchangeRateQuery } from '../../services/settingsApi';
import { formatQuoteMoney } from '../../utils/quoteCurrencyFormat';
import { HiOutlinePlus, HiOutlineFilter, HiOutlineSearch, HiX } from 'react-icons/hi';
import { FaWhatsapp } from 'react-icons/fa';

const productPrice = (product, currency, rate) => {
  if (!product) return 0;
  if (currency === 'USD') {
    if (Number(product.priceOfferUSD) > 0) return Number(product.priceOfferUSD);
    if (Number(product.priceUSD) > 0) return Number(product.priceUSD);
    if (Number(product.precioOferta) > 0) return Number(product.precioOferta) / rate;
    if (Number(product.precio) > 0) return Number(product.precio) / rate;
    if (Number(product.priceOfferPesos) > 0) return Number(product.priceOfferPesos) / rate;
    if (Number(product.pricePesos) > 0) return Number(product.pricePesos) / rate;
    return 0;
  }
  if (Number(product.priceOfferPesos) > 0) return Number(product.priceOfferPesos);
  if (Number(product.pricePesos) > 0) return Number(product.pricePesos);
  if (Number(product.precioOferta) > 0) return Number(product.precioOferta);
  if (Number(product.precio) > 0) return Number(product.precio);
  if (Number(product.priceOfferUSD) > 0) return Number(product.priceOfferUSD) * rate;
  if (Number(product.priceUSD) > 0) return Number(product.priceUSD) * rate;
  return 0;
};

const QuoteFormModal = ({ quote, onClose, onSuccess }) => {
  const [saving, setSaving] = useState(false);
  const [clientQuery, setClientQuery] = useState('');
  const [clientOpen, setClientOpen] = useState(false);
  const [productQuery, setProductQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [unitPrice, setUnitPrice] = useState(0);
  const [productOpen, setProductOpen] = useState(false);
  const [currency, setCurrency] = useState('USD');
  const { data: exchange } = useGetExchangeRateQuery();
  const rate = exchange?.rate || 1000;
  const [createQuote] = useCreateQuoteMutation();
  const [updateQuote] = useUpdateQuoteMutation();
  const { data: productsData = {} } = useGetProductsQuery({ limit: 10000, page: 1 }, { refetchOnMountOrArgChange: false, refetchOnFocus: false, refetchOnReconnect: false });
  const { data: usersData = { users: [] } } = useGetUsersListQuery({ limit: 10000, skip: 0 }, { refetchOnMountOrArgChange: false, refetchOnFocus: false, refetchOnReconnect: false });
  const products = productsData?.products || [];
  const clients = (usersData?.users || []).filter((user) => user.role === 'user');
  const [form, setForm] = useState({
    clientId: quote?.client?._id || '',
    items: quote?.items || [],
    instalacion: quote?.instalacion
      ? { ...quote.instalacion, currency: quote.instalacion.currency || 'USD' }
      : { incluye: false, monto: 0, descripcion: '', currency: 'USD' },
    notas: quote?.notas || '',
  });

  useEffect(() => {
    if (quote?.client?.nombre) setClientQuery(quote.client.nombre);
  }, [quote]);

  const totals = useMemo(() => {
    const byCurrency = {
      USD: { subtotal: 0, instalacion: 0, total: 0 },
      ARS: { subtotal: 0, instalacion: 0, total: 0 },
    };
    form.items.forEach((item) => {
      const key = item.currency === 'ARS' ? 'ARS' : 'USD';
      byCurrency[key].subtotal += (Number(item.cantidad) || 0) * (Number(item.precioUnitario) || 0);
    });
    if (form.instalacion.incluye && Number(form.instalacion.monto) > 0) {
      const key = form.instalacion.currency === 'ARS' ? 'ARS' : 'USD';
      byCurrency[key].instalacion = Number(form.instalacion.monto);
    }
    byCurrency.USD.total = byCurrency.USD.subtotal + byCurrency.USD.instalacion;
    byCurrency.ARS.total = byCurrency.ARS.subtotal + byCurrency.ARS.instalacion;
    return { byCurrency };
  }, [form]);

  const selectProduct = (product) => {
    const price = productPrice(product, currency, rate);
    setSelectedProduct(product);
    setUnitPrice(Number(price.toFixed(2)));
    setProductQuery(product.nombre);
    setProductOpen(false);
  };

  const addItem = () => {
    if (!selectedProduct) {
      toast.error('Selecciona un producto');
      return;
    }
    if (!unitPrice || unitPrice <= 0) {
      toast.error('Ingresa un precio válido');
      return;
    }
    setForm({
      ...form,
      items: [
        ...form.items,
        {
          producto: selectedProduct._id,
          nombre: selectedProduct.nombre,
          cantidad: parseInt(quantity, 10) || 1,
          precioUnitario: parseFloat(unitPrice),
          currency,
          exchangeRate: rate,
        },
      ],
    });
    setProductQuery('');
    setSelectedProduct(null);
    setQuantity(1);
    setUnitPrice(0);
    toast.success('Producto agregado');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.clientId) {
      toast.error('Selecciona un cliente');
      return;
    }
    if (form.items.length === 0) {
      toast.error('Agrega al menos un producto');
      return;
    }
    setSaving(true);
    try {
      if (quote) {
        await updateQuote({ id: quote._id, ...form }).unwrap();
        toast.success('Presupuesto actualizado');
      } else {
        await createQuote(form).unwrap();
        toast.success('Presupuesto creado');
      }
      onSuccess?.();
    } catch (error) {
      toast.error(error?.data?.message || 'Error al guardar presupuesto');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-gray-700">
        <div className="sticky top-0 bg-gray-800 p-6 border-b border-gray-700 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-100">{quote ? 'Editar Presupuesto' : 'Crear Presupuesto'}</h2>
          <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-200 text-2xl transition-colors">
            <HiX size={24} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">Cliente *</label>
            <div className="relative">
              <div className="flex items-center gap-2 bg-gray-800 border border-gray-600 rounded-lg px-3 py-2">
                <HiOutlineSearch className="text-gray-500" />
                <input
                  type="text"
                  value={clientQuery}
                  onChange={(event) => setClientQuery(event.target.value)}
                  onFocus={() => setClientOpen(true)}
                  placeholder="Buscar cliente por nombre o email..."
                  className="flex-1 bg-gray-800 text-gray-100 placeholder-gray-500 focus:outline-none"
                />
              </div>
              {clientOpen && (
                <div className="absolute top-full left-0 right-0 bg-gray-800 border border-gray-600 rounded-lg mt-1 max-h-40 overflow-y-auto z-10">
                  {clients
                    .filter((user) => !clientQuery || user.nombre?.toLowerCase().includes(clientQuery.toLowerCase()) || user.email?.toLowerCase().includes(clientQuery.toLowerCase()))
                    .slice(0, clientQuery ? 100 : 12)
                    .map((user) => (
                      <button
                        key={user._id}
                        type="button"
                        onClick={() => {
                          setForm({ ...form, clientId: user._id });
                          setClientQuery(user.nombre);
                          setClientOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-gray-300 hover:bg-gray-700 border-b border-gray-700 last:border-0"
                      >
                        <div className="font-medium text-gray-200">{user.nombre}</div>
                        <div className="text-xs text-gray-500">{user.email}</div>
                      </button>
                    ))}
                </div>
              )}
              {form.clientId && <div className="mt-1 text-xs text-green-400">✓ Cliente seleccionado: {clientQuery}</div>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-3">Productos *</label>
            <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 mb-4">
              <div className="mb-4 flex gap-2">
                <button type="button" onClick={() => setCurrency('USD')} className={`py-1 px-3 rounded text-sm font-medium transition-colors ${currency === 'USD' ? 'bg-[#2563EB] text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}>USD</button>
                <button type="button" onClick={() => setCurrency('ARS')} className={`py-1 px-3 rounded text-sm font-medium transition-colors ${currency === 'ARS' ? 'bg-green-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}>ARS</button>
              </div>
              <div className="flex gap-2 mb-3">
                <div className="flex-1 relative">
                  <div className="flex items-center bg-gray-700 border border-gray-600 rounded px-2">
                    <HiOutlineSearch className="text-gray-500" />
                    <input
                      type="text"
                      value={productQuery}
                      onChange={(event) => {
                        setProductQuery(event.target.value);
                        setSelectedProduct(null);
                      }}
                      onFocus={() => setProductOpen(true)}
                      placeholder="Buscar producto..."
                      className="flex-1 bg-gray-700 border-0 rounded px-3 py-2 text-gray-100 placeholder-gray-500 focus:outline-none"
                    />
                  </div>
                  {productOpen && (
                    <div className="absolute top-full left-0 right-0 bg-gray-800 border border-gray-600 rounded mt-1 max-h-40 overflow-y-auto z-10">
                      {products
                        .filter((product) => !productQuery || product.nombre?.toLowerCase().includes(productQuery.toLowerCase()))
                        .slice(0, productQuery ? 100 : 12)
                        .map((product) => (
                          <button key={product._id} type="button" onClick={() => selectProduct(product)} className="w-full text-left px-3 py-2 text-gray-300 hover:bg-gray-700 border-b border-gray-700 last:border-0 transition-colors">
                            <div className="flex justify-between items-center">
                              <span>{product.nombre}</span>
                              <span className="text-xs text-gray-400">{formatQuoteMoney(productPrice(product, currency, rate), currency)}</span>
                            </div>
                          </button>
                        ))}
                    </div>
                  )}
                </div>
              </div>
              {selectedProduct && (
                <div className="bg-gray-700 p-3 rounded mb-3 border border-gray-600">
                  <div className="flex justify-between items-center mb-3">
                    <div className="font-semibold text-gray-100">{selectedProduct.nombre}</div>
                  </div>
                  <div className="flex gap-2 mb-2">
                    <div className="flex-1">
                      <label className="text-xs text-gray-300 mb-1 block">Cantidad</label>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={quantity}
                        onChange={(event) => {
                          const value = event.target.value;
                          if (value === '' || /^\d+$/.test(value)) setQuantity(value === '' ? 1 : parseInt(value, 10));
                        }}
                        placeholder="1"
                        className="w-full bg-gray-600 border border-gray-500 rounded px-2 py-1 text-sm text-gray-100 focus:outline-none"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="text-xs text-gray-300 mb-1 block">Precio ({currency})</label>
                      <input
                        type="text"
                        inputMode="decimal"
                        value={unitPrice}
                        onChange={(event) => {
                          const value = event.target.value;
                          if (value === '' || /^\d*\.?\d*$/.test(value)) setUnitPrice(value);
                        }}
                        placeholder="0.00"
                        className="w-full bg-gray-600 border border-gray-500 rounded px-2 py-1 text-sm text-gray-100 focus:outline-none"
                        autoFocus
                      />
                    </div>
                  </div>
                  <button type="button" onClick={addItem} className="w-full bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded text-sm font-medium transition">
                    ✓ Agregar
                  </button>
                </div>
              )}
              {form.items.length > 0 && (
                <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-700 border-b border-gray-600">
                      <tr>
                        <th className="text-left px-4 py-2 text-gray-300">Producto</th>
                        <th className="text-center px-2 py-2 text-gray-300">Cantidad</th>
                        <th className="text-right px-2 py-2 text-gray-300">P. Unitario</th>
                        <th className="text-right px-2 py-2 text-gray-300">Subtotal</th>
                        <th className="text-center px-2 py-2 text-gray-300">Acción</th>
                      </tr>
                    </thead>
                    <tbody>
                      {form.items.map((item, index) => (
                        <tr key={`${item.producto}-${index}`} className="border-b border-gray-700 hover:bg-gray-700 transition-colors">
                          <td className="px-4 py-2 text-gray-200">{item.nombre}</td>
                          <td className="text-center px-2 py-2 text-gray-300">{item.cantidad}</td>
                          <td className="text-right px-2 py-2 text-gray-300">{formatQuoteMoney(item.precioUnitario, item.currency || 'USD')}</td>
                          <td className="text-right px-2 py-2 font-semibold text-green-400">{formatQuoteMoney(item.cantidad * item.precioUnitario, item.currency || 'USD')}</td>
                          <td className="text-center px-2 py-2">
                            <button type="button" onClick={() => setForm({ ...form, items: form.items.filter((_, i) => i !== index) })} className="text-red-400 hover:text-red-300 transition-colors">
                              <HiX size={20} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {form.items.length === 0 && (
                <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 text-center text-gray-400">
                  Busca y agrega productos para crear el presupuesto
                </div>
              )}
            </div>
          </div>

          <div className="border border-gray-600 rounded-lg p-4 bg-gray-800">
            <label className="flex items-center gap-2 cursor-pointer mb-3">
              <input
                type="checkbox"
                checked={form.instalacion.incluye}
                onChange={(event) => setForm({ ...form, instalacion: { ...form.instalacion, incluye: event.target.checked } })}
                className="w-4 h-4 rounded bg-gray-700 border-gray-600 text-blue-600 cursor-pointer"
              />
              <span className="font-medium text-gray-300">Incluir Instalación</span>
            </label>
            {form.instalacion.incluye && (
              <div className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    inputMode="decimal"
                    value={form.instalacion.monto === 0 ? '' : form.instalacion.monto}
                    onChange={(event) => {
                      const value = event.target.value;
                      if (value === '' || /^\d*\.?\d*$/.test(value)) {
                        setForm({ ...form, instalacion: { ...form.instalacion, monto: value === '' ? 0 : parseFloat(value) || 0 } });
                      }
                    }}
                    placeholder="Monto de instalación"
                    className="flex-1 bg-gray-700 border border-gray-600 rounded px-3 py-2 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#1EB6FF]"
                  />
                  <select
                    value={form.instalacion.currency || 'USD'}
                    onChange={(event) => setForm({ ...form, instalacion: { ...form.instalacion, currency: event.target.value } })}
                    className="min-w-[90px] bg-gray-700 border border-gray-600 rounded px-3 py-2 text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#1EB6FF]"
                  >
                    <option value="USD">USD</option>
                    <option value="ARS">ARS</option>
                  </select>
                </div>
                <textarea
                  value={form.instalacion.descripcion}
                  onChange={(event) => setForm({ ...form, instalacion: { ...form.instalacion, descripcion: event.target.value } })}
                  placeholder="Descripción de la instalación"
                  className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#1EB6FF]"
                  rows="2"
                />
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">Notas Internas</label>
            <textarea
              value={form.notas}
              onChange={(event) => setForm({ ...form, notas: event.target.value })}
              placeholder="Notas visibles solo para el admin..."
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#1EB6FF]"
              rows="3"
            />
          </div>

          <div className="bg-gradient-to-r from-[#172554] to-[#1E3A8A] rounded-lg p-4 border border-[#2563EB]/40">
            {totals.byCurrency.USD.total > 0 && (
              <div className={totals.byCurrency.ARS.total > 0 ? 'mb-4 pb-4 border-b border-blue-600' : ''}>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-300">Subtotal USD:</span>
                  <span className="font-medium text-gray-100">{formatQuoteMoney(totals.byCurrency.USD.subtotal, 'USD', { withCurrency: false })}</span>
                </div>
                {totals.byCurrency.USD.instalacion > 0 && (
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300">Instalación USD:</span>
                    <span className="font-medium text-gray-100">{formatQuoteMoney(totals.byCurrency.USD.instalacion, 'USD', { withCurrency: false })}</span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-bold pt-2">
                  <span className="text-gray-200">Total USD:</span>
                  <span className="text-green-400">{formatQuoteMoney(totals.byCurrency.USD.total, 'USD', { withCurrency: false })}</span>
                </div>
              </div>
            )}
            {totals.byCurrency.ARS.total > 0 && (
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-300">Subtotal ARS:</span>
                  <span className="font-medium text-gray-100">{formatQuoteMoney(totals.byCurrency.ARS.subtotal, 'ARS', { withCurrency: false })}</span>
                </div>
                {totals.byCurrency.ARS.instalacion > 0 && (
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300">Instalación ARS:</span>
                    <span className="font-medium text-gray-100">{formatQuoteMoney(totals.byCurrency.ARS.instalacion, 'ARS', { withCurrency: false })}</span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-bold pt-2">
                  <span className="text-gray-200">Total ARS:</span>
                  <span className="text-green-400">{formatQuoteMoney(totals.byCurrency.ARS.total, 'ARS', { withCurrency: false })}</span>
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-4">
            <button type="submit" disabled={saving} className="flex-1 bg-[#1EB6FF] hover:bg-[#4DC6FF] disabled:bg-gray-600 text-[#041018] px-6 py-2 rounded-lg font-medium transition-colors">
              {saving ? 'Guardando...' : 'Guardar Presupuesto'}
            </button>
            <button type="button" onClick={onClose} className="flex-1 border border-gray-600 text-gray-300 hover:bg-gray-800 px-6 py-2 rounded-lg font-medium transition-colors">
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const SkeletonRow = () => (
  <tr className="border-b border-white/5 animate-pulse">
    <td className="px-6 py-4"><div className="h-4 w-16 bg-white/10 rounded" /></td>
    <td className="px-6 py-4">
      <div className="h-4 w-32 bg-white/10 rounded mb-2" />
      <div className="h-3 w-24 bg-white/10 rounded" />
    </td>
    <td className="px-6 py-4"><div className="h-4 w-20 bg-white/10 rounded" /></td>
    <td className="px-6 py-4"><div className="h-6 w-20 bg-white/10 rounded-full" /></td>
    <td className="px-6 py-4"><div className="h-4 w-24 bg-white/10 rounded" /></td>
    <td className="px-6 py-4"><div className="h-8 w-16 bg-white/10 rounded" /></td>
  </tr>
);

const statusClass = (estado) => {
  switch (estado) {
    case 'borrador':
      return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    case 'enviado':
      return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
    case 'aceptado':
      return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.1)]';
    case 'rechazado':
      return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
    default:
      return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
  }
};

const AdminQuotes = () => {
  const { data, isLoading } = useGetAllQuotesQuery();
  const quotes = Array.isArray(data?.quotes) ? data.quotes : Array.isArray(data) ? data : [];
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState('todos');
  const filtered = quotes.filter((quote) => (filter === 'todos' ? true : quote.estado === filter));

  const shareWhatsApp = (quote) => {
    const message = `Hola ${quote.client.nombre}, te envío el presupuesto ${quote.numero} de Ausauth. Puedes revisarlo aquí y avisarme cualquier duda. ¡Saludos!`;
    const phone = quote.client.telefono?.replace(/\D/g, '') || '';
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto px-4 py-10">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-5xl font-black text-white italic tracking-tighter uppercase mb-2">
              Gestión de <span className="text-primary-400">Presupuestos</span>
            </h1>
            <p className="text-gray-400 font-medium">Control total de ventas y cotizaciones Ausauth Dev.</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowForm(true)}
            className="bg-primary-400 text-black px-8 py-4 rounded-2xl flex items-center gap-3 transition-all font-black uppercase text-sm shadow-xl shadow-primary-400/10"
          >
            <HiOutlinePlus size={20} />
            Nuevo Presupuesto
          </motion.button>
        </header>

        {showForm && <QuoteFormModal onClose={() => setShowForm(false)} onSuccess={() => setShowForm(false)} />}

        <div className="flex flex-wrap items-center gap-3 mb-8 bg-gray-900/50 p-2 rounded-3xl border border-white/5 backdrop-blur-xl w-fit">
          <div className="flex items-center gap-2 px-4 text-gray-500">
            <HiOutlineFilter size={18} />
            <span className="text-[10px] font-black uppercase tracking-widest">Filtrar</span>
          </div>
          {['todos', 'borrador', 'enviado', 'aceptado', 'rechazado'].map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setFilter(value)}
              className={`px-6 py-2.5 rounded-2xl capitalize transition-all text-xs font-black tracking-widest ${filter === value ? 'bg-white text-black shadow-lg scale-105' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
            >
              {value}
            </button>
          ))}
        </div>

        <div className="bg-gray-900/50 backdrop-blur-xl border border-white/5 rounded-[2.5rem] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-500 uppercase text-[10px] tracking-[0.2em] border-b border-white/5">
                  <th className="px-8 py-6 font-black">Referencia</th>
                  <th className="px-8 py-6 font-black">Cliente</th>
                  <th className="px-8 py-6 font-black">Total</th>
                  <th className="px-8 py-6 font-black">Estado</th>
                  <th className="px-8 py-6 font-black">Fecha</th>
                  <th className="px-8 py-6 font-black text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {isLoading ? (
                  <>
                    <SkeletonRow />
                    <SkeletonRow />
                    <SkeletonRow />
                  </>
                ) : filtered.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-8 py-20 text-center">
                      <p className="text-gray-500 font-bold italic">No se encontraron presupuestos en esta categoría.</p>
                    </td>
                  </tr>
                ) : (
                  <AnimatePresence mode="popLayout">
                    {filtered.map((quote) => (
                      <motion.tr
                        key={quote._id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="group hover:bg-white/[0.02] transition-colors"
                      >
                        <td className="px-8 py-6">
                          <span className="font-mono text-primary-400 font-black tracking-tighter text-lg">{quote.numero}</span>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex flex-col">
                            <span className="text-white font-black text-base">{quote.client?.nombre}</span>
                            <span className="text-gray-500 text-xs font-medium">{quote.client?.email}</span>
                          </div>
                        </td>
                        <td className="px-8 py-6 font-black">
                          <div className="flex flex-col gap-0.5">
                            {quote.totales?.USD?.total > 0 && <span className="text-emerald-400 text-lg">{formatQuoteMoney(quote.totales.USD.total, 'USD')}</span>}
                            {quote.totales?.ARS?.total > 0 && <span className="text-gray-300 text-xs">{formatQuoteMoney(quote.totales.ARS.total, 'ARS')}</span>}
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${statusClass(quote.estado)}`}>
                            {quote.estado}
                          </span>
                        </td>
                        <td className="px-8 py-6 text-gray-400 font-bold tabular-nums">
                          {new Date(quote.createdAt).toLocaleDateString('es-AR')}
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex items-center justify-center gap-3">
                            <QuoteCard quote={quote} isAdmin />
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => shareWhatsApp(quote)}
                              className="w-10 h-10 rounded-xl bg-green-500/10 text-green-500 flex items-center justify-center hover:bg-green-500 hover:text-white transition-all shadow-lg shadow-green-500/5"
                              title="Compartir por WhatsApp"
                            >
                              <FaWhatsapp size={18} />
                            </motion.button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminQuotes;
