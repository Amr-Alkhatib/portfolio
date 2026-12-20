// Project page (work/report-automation.html): language switch and the demo video.
// The page is complete without JavaScript; this only adds the switch and the large play button.
import '../styles.css';
import '../privacy/privacy.css';
import '../video/video.css';
import './project.css';
import { wireVideo } from '../video/play.js';

const root = document.documentElement;
const lang = () => (root.dataset.lang === 'de' ? 'de' : 'en');

function render() {
  const l = lang();
  document.querySelectorAll('[data-set-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setLang === l)));
  document.querySelectorAll('[data-aria-en]').forEach((el) => el.setAttribute('aria-label', el.dataset['aria' + (l === 'de' ? 'De' : 'En')]));
}

function setLang(l) {
  root.dataset.lang = l;
  root.lang = l;
  try { localStorage.setItem('lang', l); } catch (e) { /* private mode */ }
  try { const u = new URL(location.href); if (u.searchParams.has('lang')) { u.searchParams.delete('lang'); history.replaceState(null, '', u); } } catch (e) { /* sandboxed */ }
  render();
}

document.querySelectorAll('[data-set-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.setLang)));
window.addEventListener('storage', (e) => { if (e.key === 'lang' && (e.newValue === 'en' || e.newValue === 'de')) { root.dataset.lang = e.newValue; root.lang = e.newValue; render(); } });
if (!root.dataset.lang) root.dataset.lang = 'en';
render();

document.querySelectorAll('.vid-frame').forEach((frame) => {
  const btn = frame.querySelector('.vid-play'), video = frame.querySelector('video');
  if (btn && video && video.paused && video.currentTime === 0) btn.hidden = false;
  wireVideo(frame);
});
