import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { logout, setCredentials } from '../features/auth/authSlice';

const resolveBaseUrl = () => {
  if (typeof window !== 'undefined' && window.location) {
    const host = window.location.hostname;
    if (host === 'localhost' || host === '127.0.0.1' || host.startsWith('localhost:')) {
      return '/api';
    }
  }
  return import.meta.env.VITE_API_URL || 'https://ausauth-web-oficial.onrender.com/api';
};

let memoryToken = null;

export const setMemoryToken = (token) => {
  memoryToken = token;
  if (token) {
    sessionStorage.setItem('_auth_token', token);
    sessionStorage.setItem('quoteToken', token);
  }
};

export const getMemoryToken = () => memoryToken || sessionStorage.getItem('quoteToken');

export const clearMemoryToken = () => {
  memoryToken = null;
  sessionStorage.removeItem('_auth_token');
  sessionStorage.removeItem('quoteToken');
};

const rawBaseQuery = fetchBaseQuery({
  baseUrl: resolveBaseUrl(),
  credentials: 'include',
  prepareHeaders: (headers, { getState }) => {
    let token = getState()?.auth?.accessToken;
    if (!token) token = sessionStorage.getItem('_auth_token');
    if (!token) token = memoryToken;
    if (token) headers.set('Authorization', `Bearer ${token}`);
    return headers;
  },
});

export const baseQueryWithReauth = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  if (result?.error?.status === 401) {
    const refresh = await rawBaseQuery({ url: '/auth/refresh', method: 'POST' }, api, extraOptions);
    if (refresh.data) {
      if (refresh.data.accessToken) {
        setMemoryToken(refresh.data.accessToken);
        const currentUser = api.getState()?.auth?.user;
        api.dispatch(
          setCredentials({
            user: refresh.data.user || currentUser,
            accessToken: refresh.data.accessToken,
          })
        );
      }
      result = await rawBaseQuery(args, api, extraOptions);
    } else {
      memoryToken = null;
      api.dispatch(logout());
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: [
    'Project',
    'Category',
    'User',
    'Users',
    'UserStats',
    'Quote',
    'Service',
    'Testimonial',
    'FAQ',
    'Job',
    'Upload',
    'Popup',
    'Download',
    'Cart',
    'ExchangeRate',
    'Recommendations',
    'ClientRecommendations',
    'Product',
  ],
  endpoints: () => ({}),
});
