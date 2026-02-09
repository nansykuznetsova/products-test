import { useMemo } from 'react';

import {
  type QueryKey,
  useMutation,
  useQuery,
  useQueryClient
} from '@tanstack/react-query';
import type { AxiosError } from 'axios';

import { PRODUCTS_PAGE_SIZE, PRODUCTS_QUERY_KEY } from '@/constants';
import { productsApi } from '@/shared/api';
import type {
  AddProductPayload,
  GetProductsParams,
  Product,
  ProductsResponse,
  UpdateProductPayload
} from '@/shared/types/api';

export { PRODUCTS_PAGE_SIZE };

interface ProductsQueryParams extends GetProductsParams {
  searchQuery?: string;
  page?: number;
}

function getProductsQueryKey(params?: GetProductsParams): QueryKey {
  return params ? [...PRODUCTS_QUERY_KEY, params] : PRODUCTS_QUERY_KEY;
}

export function useProducts(params?: ProductsQueryParams) {
  const queryClient = useQueryClient();

  const normalizedParams = useMemo<GetProductsParams | undefined>(() => {
    if (!params) return undefined;

    const { page, limit, skip, ...rest } = params;

    if (page && limit == null && skip == null) {
      return {
        ...rest,
        limit: PRODUCTS_PAGE_SIZE,
        skip: (page - 1) * PRODUCTS_PAGE_SIZE
      };
    }

    return params;
  }, [params]);

  const query = useQuery({
    queryKey: getProductsQueryKey(normalizedParams),
    queryFn: async (): Promise<ProductsResponse> => {
      if (params?.searchQuery) {
        return productsApi.searchProducts(params.searchQuery, normalizedParams);
      }
      return productsApi.getProducts(normalizedParams);
    }
  });

  const addProductMutation = useMutation<
    Product,
    AxiosError<{ message?: string }>,
    AddProductPayload
  >({
    mutationFn: productsApi.addProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PRODUCTS_QUERY_KEY });
    }
  });

  const updateProductMutation = useMutation<
    Product,
    AxiosError<{ message?: string }>,
    { id: number; payload: UpdateProductPayload }
  >({
    mutationFn: ({ id, payload }) => productsApi.updateProduct(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PRODUCTS_QUERY_KEY });
    }
  });

  const mutationError =
    addProductMutation.error?.response?.data?.message ??
    updateProductMutation.error?.response?.data?.message ??
    addProductMutation.error?.message ??
    updateProductMutation.error?.message ??
    null;

  const total = query.data?.total ?? 0;
  const totalPages =
    params?.page != null ? Math.ceil(total / PRODUCTS_PAGE_SIZE) : undefined;

  return {
    products: query.data?.products ?? [],
    total,
    totalPages,
    currentPage: params?.page,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    error: query.error?.message ?? mutationError,
    refetch: query.refetch,
    addProduct: addProductMutation.mutateAsync,
    updateProduct: updateProductMutation.mutateAsync,
    isAdding: addProductMutation.isPending,
    isUpdating: updateProductMutation.isPending
  };
}
