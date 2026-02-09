import { type ChangeEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import {
  Box,
  Button,
  Checkbox,
  Divider,
  FormControlLabel,
  IconButton,
  InputAdornment,
  TextField,
  Typography
} from '@mui/material';

import { useAuth } from '@/features/auth';

export const LoginForm = () => {
  const navigate = useNavigate();
  const { login, isLoading, error } = useAuth();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [usernameError, setUsernameError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleUsernameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setUsername(e.target.value);
    setUsernameError('');
  };
  const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    setPasswordError('');
  };
  const handleClearUsername = () => {
    setUsername('');
    setUsernameError('');
  };
  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);
  const handleRememberMeChange = (e: ChangeEvent<HTMLInputElement>) =>
    setRememberMe(e.target.checked);

  const handleSubmit = async () => {
    setUsernameError('');
    setPasswordError('');

    let hasError = false;
    if (!username.trim()) {
      setUsernameError('Обязательное поле');
      hasError = true;
    }
    if (!password) {
      setPasswordError('Обязательное поле');
      hasError = true;
    }
    if (hasError) return;

    try {
      await login(username, password, rememberMe);
      navigate('/products', { replace: true });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box
      sx={{ width: 399, display: 'flex', flexDirection: 'column', gap: '20px' }}
    >
      <TextField
        label='Логин'
        value={username}
        onChange={handleUsernameChange}
        placeholder='Введите логин'
        error={!!usernameError}
        helperText={usernameError}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position='start'>
                <PersonOutlineIcon color='action' />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position='end'>
                <IconButton
                  size='small'
                  onClick={handleClearUsername}
                >
                  <CloseOutlinedIcon />
                </IconButton>
              </InputAdornment>
            )
          }
        }}
      />
      <TextField
        label='Пароль'
        type={showPassword ? 'text' : 'password'}
        value={password}
        onChange={handlePasswordChange}
        placeholder='Введите пароль'
        error={!!passwordError}
        helperText={passwordError}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position='start'>
                <LockOutlinedIcon color='action' />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position='end'>
                <IconButton
                  size='small'
                  onClick={togglePasswordVisibility}
                >
                  {showPassword ? (
                    <VisibilityOutlinedIcon />
                  ) : (
                    <VisibilityOffOutlinedIcon />
                  )}
                </IconButton>
              </InputAdornment>
            )
          }
        }}
      />

      <FormControlLabel
        control={
          <Checkbox
            checked={rememberMe}
            onChange={handleRememberMeChange}
          />
        }
        label='Запомнить данные'
        sx={{ color: 'text.secondary' }}
      />
      <Button
        variant='contained'
        color='primary'
        sx={{
          height: 54,
          borderRadius: '12px',
          textTransform: 'none',
          fontSize: 16,
          fontWeight: 500
        }}
        onClick={handleSubmit}
        disabled={isLoading}
      >
        {isLoading ? 'Вход...' : 'Войти'}
      </Button>

      {error && (
        <Typography
          color='error'
          textAlign='center'
        >
          {error}
        </Typography>
      )}

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, marginTop: 2 }}>
        <Divider sx={{ flex: 1 }} />
        <Typography color='text.secondary'>или</Typography>
        <Divider sx={{ flex: 1 }} />
      </Box>
      <Typography
        textAlign='center'
        color='text.secondary'
      >
        Нет аккаунта?{' '}
        <Typography
          component='span'
          color='primary'
          sx={{ cursor: 'pointer', fontWeight: 500 }}
        >
          Создать
        </Typography>
      </Typography>
    </Box>
  );
};
