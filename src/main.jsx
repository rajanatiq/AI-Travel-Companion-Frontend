import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { TravelProvider } from './context/TravelContext';
import './styles/index.css';
import './styles/components.css';
import './styles/views.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <TravelProvider>
        <App />
      </TravelProvider>
    </AuthProvider>
  </React.StrictMode>
);
