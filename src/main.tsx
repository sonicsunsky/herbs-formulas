import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/global.css';
import './styles/components.css';
import { App } from './App';

// Support GitHub Pages 404.html SPA clean-URL restoration
const redirectParam = new URLSearchParams(window.location.search).get('p');
if (redirectParam && redirectParam.startsWith('/')) {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base;
  const restored = `${normalizedBase}${redirectParam}`;
  window.history.replaceState(null, '', restored);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
