import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  logout,
  restoreFromSessionStorage,
  setAuthInitialized,
  setLoading,
  setUser,
} from '../features/auth/authSlice';
import { useGetMeQuery } from '../services/authApi';

const useAuthInit = () => {
  const dispatch = useDispatch();
  const initialized = useRef(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem('_auth_token') && !initialized.current) {
        dispatch(restoreFromSessionStorage());
      }
    } catch (error) {
      console.warn('Could not restore from sessionStorage:', error);
    }
  }, [dispatch]);

  const { data, isLoading, error } = useGetMeQuery();

  useEffect(() => {
    dispatch(setLoading(isLoading));
    if (initialized.current && isLoading) return;

    if (data && !isLoading && !initialized.current) {
      dispatch(setUser(data));
      dispatch(setAuthInitialized(true));
      initialized.current = true;
      return;
    }

    if (error && !isLoading && !initialized.current) {
      const hasToken = Boolean(sessionStorage.getItem('_auth_token'));
      const status = error?.status || error?.originalStatus;
      if (status === 401 && !hasToken) {
        dispatch(setAuthInitialized(true));
        initialized.current = true;
        return;
      }
      dispatch(logout());
      dispatch(setAuthInitialized(true));
      initialized.current = true;
    }
  }, [data, error, isLoading, dispatch]);

  return isLoading;
};

export default useAuthInit;
