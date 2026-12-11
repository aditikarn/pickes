import React from 'react';
import ReactDOM from 'react-dom/client';

import './styles/tokens.css';
import './styles/global.css';
import App from './App';

// Mount our PICKES React 3D application into <div id="root"> in index.html
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
