import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { Toaster } from 'react-hot-toast';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <App />
    <Toaster
      position="bottom-right"
      gutter={8}
      containerStyle={{ zIndex: 999999 }}
      toastOptions={{
        duration: 2500,
        style: {
          background: '#059669',
          color: '#fff',
          boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
          fontSize: '0.95rem',
          padding: '14px 18px',
          borderRadius: '12px'
        },
        success: {
          iconTheme: {
            primary: '#fff',
            secondary: '#059669',
          },
        },
        error: {
          iconTheme: {
            primary: '#dc2626',
            secondary: '#fff',
          },
        },
      }}
    />
  </React.StrictMode>
);
