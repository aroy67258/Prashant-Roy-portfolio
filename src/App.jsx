import React from 'react';
import { AppRouter } from './routes/AppRouter';
import { PortfolioProvider } from './context/PortfolioContext';
import { ToastProvider } from './context/ToastContext';
import { ThemeProvider } from './context/ThemeContext';

export function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <PortfolioProvider>
          <AppRouter />
        </PortfolioProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
