import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { selectCurrentUser } from '../features/auth/authSlice';
import {
  addItem,
  clearGuestCart,
  removeItem,
  selectCartCount,
  selectCartIsOpen,
  selectCartItems,
  selectCartTotal,
  setItems,
  toggleCart,
  updateQuantity,
} from '../features/cart/cartSlice';
import {
  useAddToCartMutation,
  useClearCartMutation,
  useRemoveFromCartMutation,
  useUpdateCartItemMutation,
} from '../services/cartApi';

const useCart = () => {
  const dispatch = useDispatch();
  const user = useSelector(selectCurrentUser);
  const items = useSelector(selectCartItems);
  const count = useSelector(selectCartCount);
  const total = useSelector(selectCartTotal);
  const isOpen = useSelector(selectCartIsOpen);
  const [addToCartRequest] = useAddToCartMutation();
  const [removeFromCartRequest] = useRemoveFromCartMutation();
  const [updateCartItemRequest] = useUpdateCartItemMutation();
  const [clearCartRequest] = useClearCartMutation();

  return {
    items,
    count,
    total,
    isOpen,
    addToCart: async (producto, cantidad = 1, talla, color) => {
      if (user) {
        try {
          const result = await addToCartRequest({
            productoId: producto._id,
            cantidad,
            talla,
            color,
          }).unwrap();
          if (result?.items) dispatch(setItems(result.items));
          toast.success('Agregado al carrito', { duration: 1500 });
        } catch (error) {
          toast.error(error?.data?.message || 'Error al agregar al carrito');
        }
        return;
      }
      dispatch(addItem({ producto, cantidad, talla, color }));
      toast.success('Agregado al carrito', { duration: 1500 });
    },
    removeFromCart: async (productoId, talla, color) => {
      if (user) {
        try {
          const result = await removeFromCartRequest({ productoId, talla, color }).unwrap();
          if (result?.items) dispatch(setItems(result.items));
        } catch {
          dispatch(removeItem(productoId));
        }
        return;
      }
      dispatch(removeItem(productoId));
    },
    updateQuantity: async (productoId, cantidad, talla, color) => {
      if (user) {
        try {
          if (cantidad <= 0) {
            const result = await removeFromCartRequest({ productoId, talla, color }).unwrap();
            if (result?.items) dispatch(setItems(result.items));
          } else {
            const result = await updateCartItemRequest({ productoId, cantidad, talla, color }).unwrap();
            if (result?.items) dispatch(setItems(result.items));
          }
        } catch {
          dispatch(updateQuantity({ productoId, cantidad }));
        }
        return;
      }
      dispatch(updateQuantity({ productoId, cantidad }));
    },
    clearCart: async () => {
      if (user) {
        try {
          await clearCartRequest().unwrap();
        } catch {
          /* keep local clear */
        }
      }
      dispatch(clearGuestCart());
    },
    toggleCart: () => dispatch(toggleCart()),
  };
};

export default useCart;
