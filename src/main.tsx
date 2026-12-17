import React from 'react';
import ReactDOM from 'react-dom/client';
import { AppStateProvider } from '@/hooks/useAppState';
import { AppRouter } from '@/routes/AppRouter';
import '@/styles/index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AppStateProvider>
      <AppRouter />
    </AppStateProvider>
  </React.StrictMode>
);
