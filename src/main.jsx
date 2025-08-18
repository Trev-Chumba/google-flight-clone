import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';

import '@fontsource/roboto';

const theme = createTheme({
  typography: { fontFamily: 'Roboto, Arial, sans-serif' },
  colorSchemes: {
    light: {
      palette: {
        background: { paper: '#fefefe', default: '#ffffff' },
        text: { primary: '#1f1f1f', secondary: '#5f6368' },
        grey: { main: '#b6b6b6' },
        primary: { main: '#1967d2', contrastText: '#e8f0fe' },
      },
    },
    dark: {
      palette: {
        background: { default: '#202124', paper: '#292a2d' },
        text: { primary: '#e8eaed', secondary: '#bdc1c6' },
        divider: 'rgba(255,255,255,0.12)',
        primary: { main: '#4285f4;', contrastText: '#8ab4f8' },
        grey: { main: '#626465' },
      },
    },
  },
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme} defaultMode="system">
      <CssBaseline />
      <App />
    </ThemeProvider>
  </StrictMode>
);
