import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { logout, selectCurrentUser, selectIsAdmin } from '../features/auth/authSlice';
import { clearGuestCart } from '../features/cart/cartSlice';
import { useLogoutMutation } from '../services/authApi';

const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(selectCurrentUser);
  const isAdmin = useSelector(selectIsAdmin);
  const [logoutRequest] = useLogoutMutation();

  return {
    user,
    isAdmin,
    isAuthenticated: Boolean(user),
    logout: async () => {
      try {
        await logoutRequest().unwrap();
      } catch {
        /* session already invalid */
      }
      dispatch(logout());
      dispatch(clearGuestCart());
      toast.success('Sesión cerrada');
      navigate('/');
    },
  };
};

export default useAuth;
