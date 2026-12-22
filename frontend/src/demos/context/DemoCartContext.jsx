import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

const DemoCartContext = createContext(null);
const STORAGE_KEY = 'ausauth_demo_cart';

const readStoredCart = () => {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return { items: [], wishlist: [] };
    const parsed = JSON.parse(raw);
    return {
      items: Array.isArray(parsed.items) ? parsed.items : [],
      wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
    };
  } catch {
    return { items: [], wishlist: [] };
  }
};

export const DemoCartProvider = ({ children }) => {
  const [items, setItems] = useState(() => readStoredCart().items);
  const [wishlist, setWishlist] = useState(() => readStoredCart().wishlist);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ items, wishlist }));
    } catch {
      /* private mode */
    }
  }, [items, wishlist]);

  const addToCart = useCallback((product, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) return prev.map((i) => i.id === product.id ? { ...i, quantity: i.quantity + qty } : i);
      return [...prev, { ...product, quantity: qty }];
    });
  }, []);

  const removeFromCart = useCallback((id) => setItems((prev) => prev.filter((i) => i.id !== id)), []);
  const updateQuantity = useCallback((id, qty) => {
    if (qty <= 0) return removeFromCart(id);
    setItems((prev) => prev.map((i) => i.id === id ? { ...i, quantity: qty } : i));
  }, [removeFromCart]);

  const toggleWishlist = useCallback((product) => {
    setWishlist((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      return exists ? prev.filter((i) => i.id !== product.id) : [...prev, product];
    });
  }, []);

  const isInWishlist = useCallback((id) => wishlist.some((i) => i.id === id), [wishlist]);
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const count = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <DemoCartContext.Provider value={{ items, wishlist, addToCart, removeFromCart, updateQuantity, toggleWishlist, isInWishlist, total, count, clearCart: () => setItems([]) }}>
      {children}
    </DemoCartContext.Provider>
  );
};

export const useDemoCart = () => {
  const ctx = useContext(DemoCartContext);
  if (!ctx) throw new Error('useDemoCart must be used within DemoCartProvider');
  return ctx;
};
