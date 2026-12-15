import { createRoot } from 'react-dom/client';
import './styles.css';
import App from './App.jsx';

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('motion');
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
// index.html carries a build-time copy of the page for search engines and visitors without JavaScript
// (scripts/prerender.mjs); React draws the live page in its place.
const root = document.getElementById('root');
root.querySelector(':scope > [data-prerender]')?.remove();
createRoot(root).render(<App />);
