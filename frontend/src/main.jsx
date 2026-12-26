import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/plus-jakarta-sans';
import './gaya/token.css';
import './gaya/tailwind.css';
import { mulaiPasang } from './lib/pasang.js';
import App from './App.jsx';

mulaiPasang();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
