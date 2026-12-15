// Build-time render of the home page (see scripts/prerender.mjs). Effects don't run here,
// so the output is the page's first frame in English, before any animation.
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export const render = () => renderToString(<App />);
