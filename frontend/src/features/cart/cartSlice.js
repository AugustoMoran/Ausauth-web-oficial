import { createSlice } from '@reduxjs/toolkit';
import { getProductPrice, detectProductCurrency } from '../../utils/detectCurrency';

const loadFromStorage = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem('guestCart') || '[]');
    return Array.isArray(parsed) ? parsed.filter(Boolean) : [];
  } catch {
    try {
      localStorage.removeItem('guestCart');
    } catch {
      /* ignore */
    }
    return [];
  }
};

const saveToStorage = (items) => {
  localStorage.setItem('guestCart', JSON.stringify(items));
};

const initialState = {
  items: loadFromStorage(),
  isOpen: false,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const { producto, cantidad = 1, talla, color } = action.payload;
      const productoId = producto._id || producto;
      const existing = state.items.find((i) => {
        const itemProductoId = i.producto._id || i.producto;
        return itemProductoId === productoId && i.talla === talla && i.color === color;
      });
      if (existing) {
        existing.cantidad += cantidad;
      } else {
        state.items.push({ producto, cantidad, talla, color });
      }
      saveToStorage(state.items);
    },
    removeItem: (state, action) => {
      state.items = state.items.filter(
        (i) => (i.producto._id || i.producto) !== action.payload
      );
      saveToStorage(state.items);
    },
    updateQuantity: (state, action) => {
      const { productoId, cantidad } = action.payload;
      const item = state.items.find((i) => (i.producto._id || i.producto) === productoId);
      if (item) {
        if (cantidad <= 0) {
          state.items = state.items.filter((i) => (i.producto._id || i.producto) !== productoId);
        } else {
          item.cantidad = cantidad;
        }
      }
      saveToStorage(state.items);
    },
    clearGuestCart: (state) => {
      state.items = [];
      localStorage.removeItem('guestCart');
    },
    setItems: (state, action) => {
      state.items = action.payload;
      saveToStorage(state.items);
    },
    openCart: (state) => { state.isOpen = true; },
    closeCart: (state) => { state.isOpen = false; },
    toggleCart: (state) => { state.isOpen = !state.isOpen; },
  },
});

export const { addItem, removeItem, updateQuantity, clearGuestCart, setItems, openCart, closeCart, toggleCart } = cartSlice.actions;
export default cartSlice.reducer;

// Selectors
export const selectCartItems = (state) => state.cart.items;
export const selectCartIsOpen = (state) => state.cart.isOpen;
export const selectCartCount = (state) =>
  (Array.isArray(state.cart.items) ? state.cart.items : []).reduce((sum, i) => sum + (Number(i?.cantidad) || 0), 0);
export const selectCartTotal = (state) =>
  (Array.isArray(state.cart.items) ? state.cart.items : []).reduce((sum, i) => {
    const price = getProductPrice(i?.producto);
    return sum + price * (Number(i?.cantidad) || 0);
  }, 0);

export const selectCartTotalByCurrency = (state) =>
  (Array.isArray(state.cart.items) ? state.cart.items : []).reduce((acc, i) => {
    const currency = detectProductCurrency(i?.producto) || 'ARS';
    const price = getProductPrice(i?.producto);
    acc[currency] = (acc[currency] || 0) + price * (Number(i?.cantidad) || 0);
    return acc;
  }, {});
