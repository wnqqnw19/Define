'use client';

import { Roboto } from 'next/font/google';
import { createTheme } from '@mui/material/styles';
import { poppins } from './fonts';

const roboto = Roboto({
  weight: ['300', '400', '500', '700', '900'],
  subsets: ['latin'],
  display: 'swap',
});

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      light: '#42a5f5',
      main: '#1976d2',
      dark: '#1565c0',
    },
    secondary: {
      light: '#5be7ea',
      main: '#10d1d3',
      dark: '#0abdbf',
    },
  },
  spacing: 4,
  typography: {
    fontFamily: roboto.style.fontFamily,
    h1: {
      fontSize: 50,
      fontWeight: 500,
      fontFamily: poppins.style.fontFamily,
      lineHeight: 1.2,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
        },
      },
    },
    MuiSelect: {
      defaultProps: {
        MenuProps: {
          disableScrollLock: true,
          PaperProps: {
            style: {
              maxHeight: 300,
            },
          },
        },
      },
    },
  },
});

export default theme;
