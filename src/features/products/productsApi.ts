import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export interface Product {
  id: number
  title: string
  description: string
  price: number
  discountPercentage: number
  rating: number
  stock: number
  brand: string
  category: string
  thumbnail: string
  images: string[]
}

export interface ProductsResponse {
  products: Product[]
  total: number
  skip: number
  limit: number
}

export interface ProductsQueryParams {
  limit?: number
  skip?: number
  category?: string
}

export const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://dummyjson.com',
  }),
  tagTypes: ['Products'],
  endpoints: (builder) => ({
    getProducts: builder.query<ProductsResponse, ProductsQueryParams>({
      query: ({ limit = 12, skip = 0, category }) => {
        const baseUrl = category 
          ? `/products/category/${category}` 
          : '/products'
        
        const params = new URLSearchParams()
        if (limit) params.append('limit', limit.toString())
        if (skip) params.append('skip', skip.toString())
        
        return `${baseUrl}?${params.toString()}`
      },
      providesTags: ['Products'],
    }),
    getCategories: builder.query<Array<string | { slug: string; name?: string }>, void>({
      query: () => '/products/categories',
    }),
    getProductById: builder.query<Product, number>({
      query: (id) => `/products/${id}`,
    }),
  }),
})

export const { 
  useGetProductsQuery, 
  useGetCategoriesQuery, 
  useGetProductByIdQuery 
} = productsApi