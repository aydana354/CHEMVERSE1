import { createRoot } from 'react-dom/client';
import '@fontsource/unbounded/400.css';
import '@fontsource/unbounded/600.css';
import '@fontsource/unbounded/700.css';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/700.css';
import './styles/base.css';
import './styles/app.css';
import { App } from './App';

const root = document.getElementById('root');
if (root) createRoot(root).render(<App />);
