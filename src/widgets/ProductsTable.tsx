import AddIcon from '@mui/icons-material/Add';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import {
  Box,
  Checkbox,
  CircularProgress,
  IconButton,
  Typography
} from '@mui/material';

import { HEADER_HEIGHT, ROW_HEIGHT } from '@/constants';
import type { Product } from '@/shared/types/api';

interface ProductsTableProps {
  products: Product[];
  isLoading?: boolean;
}

export const ProductsTable = ({ products, isLoading }: ProductsTableProps) => {
  return (
    <Box>
      {/* Header */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: '40px 3fr 2fr 2fr 1fr 1fr 80px',
          height: `${HEADER_HEIGHT}px`,
          alignItems: 'center',
          borderBottom: '1px solid #E5E7EB',
          color: '#6B7280'
        }}
      >
        <Checkbox />
        <Typography>Наименование</Typography>
        <Typography>Вендор</Typography>
        <Typography>Артикул</Typography>
        <Typography>Оценка</Typography>
        <Typography>Цена, ₽</Typography>
        <Box />
      </Box>

      {isLoading ? (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '150px'
          }}
        >
          <CircularProgress />
        </Box>
      ) : (
        products.map((product) => (
          <Box
            key={product.id}
            sx={{
              display: 'grid',
              gridTemplateColumns: '40px 3fr 2fr 2fr 1fr 1fr 80px',
              height: `${ROW_HEIGHT}px`,
              alignItems: 'center',
              borderBottom: '1px solid #E5E7EB'
            }}
          >
            <Checkbox />

            <Typography fontWeight={500}>{product.title}</Typography>
            <Typography fontWeight={500}>{product.brand}</Typography>
            <Typography>{product.sku}</Typography>
            <Typography>{product.rating?.toFixed(1) ?? '-'}/5</Typography>
            <Typography fontWeight={500}>
              {product.price?.toLocaleString('ru-RU')} ₽
            </Typography>

            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton
                size='small'
                color='primary'
              >
                <AddIcon />
              </IconButton>

              <IconButton size='small'>
                <MoreHorizIcon />
              </IconButton>
            </Box>
          </Box>
        ))
      )}
    </Box>
  );
};
