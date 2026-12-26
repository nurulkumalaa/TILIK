import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/plus-jakarta-sans';
import './gaya/token.css';
import './gaya/tailwind.css';
import './gaya/timbul.css';
import { mulaiPasang } from './lib/pasang.js';
import './data/balasanMasuk.js';
import PenyediaSesi from './data/PenyediaSesi.jsx';
import App from './App.jsx';

mulaiPasang();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PenyediaSesi>
      <App />
    </PenyediaSesi>
  </StrictMode>,
);
