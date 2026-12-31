import { createRoot } from 'react-dom/client';
import '@fontsource/neucha';
import '@fontsource/rubik-mono-one';
import './styles/game.css';
import './styles/update2.css';
import { App } from './ui/App';

createRoot(document.getElementById('root')!).render(<App />);

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {});
}
