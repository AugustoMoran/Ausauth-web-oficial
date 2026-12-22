import { baseApi } from './baseApi';

export const adminUsersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUsersList: builder.query({
      query: ({ role = '', search = '', limit = 20, skip = 0 } = {}) => {
        const params = new URLSearchParams();
        if (role) params.append('role', role);
        if (search) params.append('search', search);
        params.append('limit', limit);
        params.append('skip', skip);
        return `/admin/users/?${params.toString()}`;
      },
      providesTags: ['Users'],
    }),
    getUserById: builder.query({
      query: (id) => `/admin/users/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Users', id }],
    }),
    changeUserRole: builder.mutation({
      query: ({ id, newRole, zone }) => ({
        url: `/admin/users/${id}/role`,
        method: 'PUT',
        body: { newRole, zone },
      }),
      invalidatesTags: (_result, _error, { id }) => ['Users', 'UserStats', { type: 'Users', id }],
    }),
    deleteUser: builder.mutation({
      query: (id) => ({ url: `/admin/users/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Users', 'UserStats'],
    }),
    getUsersStats: builder.query({
      query: () => '/admin/users/roles/stats',
      providesTags: ['UserStats'],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetUsersListQuery,
  useGetUserByIdQuery,
  useChangeUserRoleMutation,
  useDeleteUserMutation,
  useGetUsersStatsQuery,
} = adminUsersApi;
