import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { siteConfig } from './config/siteConfig';
import { applyThemeColors } from './utils/theme';
import './index.css';

// Inject editable brand colors from src/config/siteConfig.js into CSS custom properties
applyThemeColors(siteConfig.theme);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
