import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../index.css';
import { WikiApp } from './WikiApp';

createRoot(document.getElementById('wiki-root')!).render(
  <StrictMode>
    <WikiApp />
  </StrictMode>
);
