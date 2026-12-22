import { baseApi } from './baseApi';
import { logout, setCredentials } from '../features/auth/authSlice';
import { clearMemoryToken, setMemoryToken } from './baseApi';

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    register: builder.mutation({
      query: (body) => ({ url: '/auth/register', method: 'POST', body }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          if (data.accessToken) setMemoryToken(data.accessToken);
          dispatch(setCredentials({ user: data.user, accessToken: data.accessToken }));
        } catch {
          /* handled by the form */
        }
      },
    }),
    login: builder.mutation({
      query: (body) => ({ url: '/auth/login', method: 'POST', body }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          if (data.accessToken) setMemoryToken(data.accessToken);
          dispatch(setCredentials({ user: data.user, accessToken: data.accessToken }));
        } catch {
          /* handled by the form */
        }
      },
    }),
    logout: builder.mutation({
      query: () => ({ url: '/auth/logout', method: 'POST' }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
        } catch {
          /* still clear local session */
        }
        clearMemoryToken();
        dispatch(logout());
      },
    }),
    getMe: builder.query({
      query: () => '/auth/me',
      providesTags: ['User'],
      transformResponse: (response) => {
        if (response?.accessToken) setMemoryToken(response.accessToken);
        const { accessToken, ...user } = response || {};
        return user;
      },
    }),
    updateProfile: builder.mutation({
      query: (body) => ({ url: '/users/profile', method: 'PUT', body }),
      invalidatesTags: ['User'],
    }),
    getFavorites: builder.query({
      query: () => '/users/favorites',
      providesTags: ['User'],
    }),
    toggleFavorite: builder.mutation({
      query: (id) => ({ url: `/users/favorites/${id}`, method: 'POST' }),
      invalidatesTags: ['User'],
    }),
  }),
  overrideExisting: true,
});

export const {
  useRegisterMutation,
  useLoginMutation,
  useLogoutMutation,
  useGetMeQuery,
  useUpdateProfileMutation,
  useGetFavoritesQuery,
  useToggleFavoriteMutation,
} = authApi;
