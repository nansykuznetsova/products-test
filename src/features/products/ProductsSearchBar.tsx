import { type ChangeEvent, useEffect, useState } from 'react';

import SearchIcon from '@mui/icons-material/Search';
import { Box, InputAdornment, TextField } from '@mui/material';

import { DEBOUNCE_DELAY } from '@/constants/constants';
import { useDebounce } from '@/shared/hooks/useDebounce';

interface ProductsSearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export const ProductsSearchBar = ({
  value,
  onChange
}: ProductsSearchBarProps) => {
  const [inputValue, setInputValue] = useState(value);

  const debouncedValue = useDebounce(inputValue, DEBOUNCE_DELAY);

  // Синхронизируем локальный inputValue с пропсом value
  useEffect(() => {
    setInputValue(value);
  }, [value]);

  // Вызываем onChange после дебаунса
  useEffect(() => {
    if (debouncedValue !== value) {
      onChange(debouncedValue);
    }
  }, [debouncedValue, value, onChange]);

  // Вынесенный хендлер для поля ввода
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  return (
    <Box
      sx={{
        height: '100px',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderBottom: '1px solid #E5E7EB'
      }}
    >
      <TextField
        placeholder='Найти'
        size='small'
        value={inputValue}
        onChange={handleInputChange}
        sx={{ width: '50%' }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position='start'>
                <SearchIcon color='action' />
              </InputAdornment>
            )
          }
        }}
      />
    </Box>
  );
};
