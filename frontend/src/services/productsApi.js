import { baseApi } from './baseApi';

export const productsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: (params) => ({ url: '/products', params }),
      providesTags: (result) =>
        result?.products
          ? [...result.products.map(({ _id }) => ({ type: 'Product', id: _id })), { type: 'Product', id: 'LIST' }]
          : [{ type: 'Product', id: 'LIST' }],
    }),
    getProduct: builder.query({
      query: (id) => `/products/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Product', id }],
    }),
    getRelatedProducts: builder.query({
      query: (id) => `/products/${id}/related`,
      providesTags: ['Product'],
    }),
    getProductSuggestions: builder.query({
      query: (q) => ({ url: '/products/suggestions', params: { q, limit: 10 } }),
    }),
    createProduct: builder.mutation({
      query: (body) => ({ url: '/products', method: 'POST', body }),
      invalidatesTags: [{ type: 'Product', id: 'LIST' }],
    }),
    updateProduct: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/products/${id}`, method: 'PUT', body }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Product', id }, { type: 'Product', id: 'LIST' }],
    }),
    deleteProduct: builder.mutation({
      query: (id) => ({ url: `/products/${id}`, method: 'DELETE' }),
      invalidatesTags: [{ type: 'Product', id: 'LIST' }],
    }),
    addProductImage: builder.mutation({
      query: ({ id, url, publicId }) => ({ url: `/products/${id}/images`, method: 'POST', body: { url, publicId } }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Product', id }],
    }),
    removeProductImage: builder.mutation({
      query: ({ id, publicId }) => ({ url: `/products/${id}/images`, method: 'DELETE', body: { publicId } }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Product', id }],
    }),
    addProductVideo: builder.mutation({
      query: ({ id, url, publicId }) => ({ url: `/products/${id}/videos`, method: 'POST', body: { url, publicId } }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Product', id }],
    }),
    removeProductVideo: builder.mutation({
      query: ({ id, publicId }) => ({ url: `/products/${id}/videos`, method: 'DELETE', body: { publicId } }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Product', id }],
    }),
    getCategories: builder.query({
      query: () => '/categories',
      providesTags: ['Category'],
    }),
    createCategory: builder.mutation({
      query: (body) => ({ url: '/categories', method: 'POST', body }),
      invalidatesTags: ['Category'],
    }),
    updateCategory: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/categories/${id}`, method: 'PUT', body }),
      invalidatesTags: ['Category'],
    }),
    deleteCategory: builder.mutation({
      query: (id) => ({ url: `/categories/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Category'],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetProductsQuery,
  useGetProductQuery,
  useGetRelatedProductsQuery,
  useGetProductSuggestionsQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useAddProductImageMutation,
  useRemoveProductImageMutation,
  useAddProductVideoMutation,
  useRemoveProductVideoMutation,
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} = productsApi;
