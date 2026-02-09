import { Box, Pagination, Typography } from '@mui/material';

interface ProductsPaginationProps {
  page: number;
  totalPages: number;
  totalItems?: number;
  pageSize?: number;
  onChange: (page: number) => void;
}

export const ProductsPagination = ({
  page,
  totalPages,
  totalItems,
  pageSize = 20,
  onChange
}: ProductsPaginationProps) => {
  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, totalItems ?? page * pageSize);

  return (
    <Box
      sx={{
        mt: 2,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}
    >
      <Typography color='text.secondary'>
        {totalItems != null ? `Показано ${from}–${to} из ${totalItems}` : ''}
      </Typography>

      <Pagination
        count={totalPages}
        page={page}
        color='primary'
        onChange={(_, value) => onChange(value)}
      />
    </Box>
  );
};
