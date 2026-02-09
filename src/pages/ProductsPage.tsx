import { useSearchParams } from 'react-router-dom';

import { Box } from '@mui/material';

import { DEFAULT_PAGE, PAGE_SIZE } from '@/constants';
import { ProductsPagination, ProductsSearchBar, useProducts } from '@/features';
import { ProductsTable } from '@/widgets';

export const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const pageFromUrl = Number(searchParams.get('page'));
  const page =
    Number.isFinite(pageFromUrl) && pageFromUrl > 0
      ? pageFromUrl
      : DEFAULT_PAGE;

  const searchQuery = searchParams.get('q') ?? '';

  const { products, total, isLoading } = useProducts({
    page,
    searchQuery: searchQuery || undefined
  });

  const setPage = (newPage: number) => {
    const next = new URLSearchParams(searchParams.toString());
    next.set('page', String(newPage));
    setSearchParams(next);
  };

  const setSearchQuery = (value: string) => {
    const next = new URLSearchParams(searchParams.toString());

    if (value) {
      next.set('q', value);
      next.set('page', '1'); // сброс страницы при новом поиске
    } else {
      next.delete('q');
      next.set('page', '1');
    }

    setSearchParams(next);
  };

  return (
    <Box>
      <ProductsSearchBar
        value={searchQuery}
        onChange={setSearchQuery}
      />

      <Box sx={{ px: '30px', mt: 2 }}>
        <ProductsTable
          products={products}
          isLoading={isLoading}
        />

        {!isLoading && products.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 4, color: '#6B7280' }}>
            Товары не найдены
          </Box>
        )}

        {!isLoading && products.length > 0 && (
          <ProductsPagination
            page={page}
            totalPages={Math.ceil(total / PAGE_SIZE)}
            totalItems={total}
            onChange={setPage}
          />
        )}
      </Box>
    </Box>
  );
};
