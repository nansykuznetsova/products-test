import { Box, Typography } from '@mui/material';

import { LoginForm } from '@/features/auth/LoginForm.tsx';

import Logo from '../shared/assets/logo.png';

export const LoginPage = () => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        width: '100vw',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#F5F6FA'
      }}
    >
      <Box
        sx={{
          width: 527,
          height: 761,
          borderRadius: '24px',
          backgroundColor: '#fff',
          boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: '40px'
        }}
      >
        {/* Logo */}
        <Box
          sx={{
            width: 52,
            height: 52,
            marginBottom: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Box
            component='img'
            src={Logo}
            alt='Logo'
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'contain'
            }}
          />
        </Box>

        {/* Header */}
        <Box
          sx={{
            width: 419,
            height: 83,
            textAlign: 'center',
            marginBottom: '40px'
          }}
        >
          <Typography
            variant='h4'
            fontWeight={600}
            gutterBottom
          >
            Добро пожаловать!
          </Typography>
          <Typography color='text.secondary'>
            Пожалуйста, авторизируйтесь
          </Typography>
        </Box>

        <LoginForm />
      </Box>
    </Box>
  );
};
