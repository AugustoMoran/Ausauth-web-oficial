import { baseApi } from './baseApi';

export const popupApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPopupConfig: builder.query({
      query: () => '/popup',
      providesTags: ['Popup'],
    }),
    updatePopupConfig: builder.mutation({
      query: (body) => ({ url: '/popup', method: 'PUT', body }),
      invalidatesTags: ['Popup'],
    }),
  }),
  overrideExisting: false,
});

export const { useGetPopupConfigQuery, useUpdatePopupConfigMutation } = popupApi;
