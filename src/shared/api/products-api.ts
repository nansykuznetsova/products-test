import type {
  AddProductPayload,
  GetProductsParams,
  Product,
  ProductsResponse,
  UpdateProductPayload
} from '@/shared/types/api';

import { apiClient } from './apiClient';

export const productsApi = {
  /** Список продуктов: GET /products */
  async getProducts(params?: GetProductsParams) {
    const { data } = await apiClient.get<ProductsResponse>('/products', {
      params: { limit: 30, ...params }
    });
    return data;
  },

  /** Поиск: GET /products/search */
  async searchProducts(q: string, params?: GetProductsParams) {
    const { data } = await apiClient.get<ProductsResponse>('/products/search', {
      params: { q, ...params }
    });
    return data;
  },

  /** Добавить продукт: POST /products/add */
  async addProduct(payload: AddProductPayload) {
    const { data } = await apiClient.post<Product>('/products/add', payload);
    return data;
  },

  /** Обновить продукт: PUT /products/:id */
  async updateProduct(id: number, payload: UpdateProductPayload) {
    const { data } = await apiClient.put<Product>(`/products/${id}`, payload);
    return data;
  }
};
