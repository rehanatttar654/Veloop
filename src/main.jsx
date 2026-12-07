import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/variables.css';
import './styles/global.css';
import App from './App.jsx';
import { GiveawayProvider } from './context/GiveawayContext.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <GiveawayProvider>
        <App />
      </GiveawayProvider>
    </BrowserRouter>
  </React.StrictMode>
);