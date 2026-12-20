import { useEffect, useRef } from 'react';
import { useLang, html, plain } from '../i18n.jsx';
import SplitText from '../bits/SplitText.jsx';
import SpotlightCard from '../bits/SpotlightCard.jsx';
import { wireVideo } from '../video/play.js';
import { M, reduceMotion } from '../motion.js';
import { EXPLAINER_TRANSCRIPT } from '../strings-automation.js';
import '../video/video.css';

const MEDIA = '/media/report-automation/';
export const PROJECT_URL = '/work/report-automation';

const PlayIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" /></svg>;
const Arrow = () => <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;

// The numbers below come from the project's own run (report-demo run --month 2026-11),
// its test suite (8 passed) and the workbook recalculated in LibreOffice Calc.
const STATS = [['688', 'auto.s1'], ['650', 'auto.s2'], ['38', 'auto.s3'], ['8/8', 'auto.s4']];
const CAPS = [['py', 'M8 7 4 12l4 5M16 7l4 5-4 5'], ['xl', 'M4 5h16v14H4zM4 10h16M10 5v14'], ['pipe', 'M4 7h6v4H4zM14 13h6v4h-6zM10 9h2a2 2 0 0 1 2 2v4'],
  ['rules', 'M9 12l2 2 4-4M12 3l8 4v5c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V7z'], ['rec', 'M4 8h13l-3-3M20 16H7l3 3'], ['soft', 'M4 6h16v10H4zM9 20h6M12 16v4']];

export default function Automation() {
  const { t } = useLang();
  const frame = useRef(null);
  useEffect(() => wireVideo(frame.current, { lazyPoster: true }), []);
  const watch = (e) => {
    // the button plays the video from this click; the link target still works without JavaScript
    e.preventDefault(); e.stopPropagation();
    const el = frame.current;
    if (!el) return;
    const offset = -Math.max(0, (window.innerHeight - el.offsetHeight) / 2);
    if (M.lenis) M.lenis.scrollTo(el, { offset, duration: 1 });
    else el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    const btn = el.querySelector('.vid-play');
    if (btn && !btn.hidden) btn.click(); else el.querySelector('video')?.play();
  };
  return (
    <section className="section auto" id="automation" aria-labelledby="auto-h">
      <div className="wrap">
        <div className="section-head">
          <SplitText tag="h2" text={plain(t('auto.h2'))} className="d2" splitType="lines" mask effect="rise" textAlign="left" duration={1} delay={80} />
          <span id="auto-h" hidden>{plain(t('auto.h2'))}</span>
          <p className="reveal" {...html(t('auto.p'))} />
        </div>
        <article className="project auto-feature" aria-labelledby="p-auto">
          <div className="browser-wrap reveal">
            <SpotlightCard className="browser" spotlightColor="rgba(231,184,90,0.9)" intensity={0.16} spotlightSize={420} borderGlow={0.8}>
              <div className="browser-bar"><span className="dots" aria-hidden="true"><i /><i /><i /></span><span className="url">{t('auto.bar')}</span></div>
              <figure className="vid auto-vid" id="automation-video">
                <div className="vid-frame" ref={frame}>
                  <video controls preload="none" playsInline data-poster={MEDIA + 'explainer-v1.1-poster.webp'} aria-label={t('auto.videoAria')} width="1920" height="1080">
                    <source src={MEDIA + 'explainer-v1.1-1080.mp4'} type="video/mp4" media="(min-width: 900px)" />
                    <source src={MEDIA + 'explainer-v1.1-720.mp4'} type="video/mp4" />
                    <p {...html(t('auto.fallback'))} />
                  </video>
                  <button className="vid-play" type="button" aria-label={t('auto.playAria')}>
                    <span className="vid-ring"><PlayIcon /></span>
                    <span>{t('auto.play')}<small>{t('auto.playSub')}</small></span>
                  </button>
                </div>
              </figure>
            </SpotlightCard>
            <div className="auto-under">
              <p className="vid-note">{t('auto.note')}</p>
              <details className="vid-details">
                <summary>{t('auto.transcript')}</summary>
                <div className="vid-transcript" lang="en">
                  {EXPLAINER_TRANSCRIPT.map(([ts, line]) => <p key={ts}><time>{ts}</time>{line}</p>)}
                </div>
              </details>
            </div>
          </div>
          <div className="case reveal">
            <div className="meta">
              <span className="award prize"><i aria-hidden="true" />{t('auto.chip')}</span>
              <span className="award"><i aria-hidden="true" />{t('auto.synthetic')}</span>
            </div>
            <h3 className="d3" id="p-auto">{t('auto.name')}</h3>
            <p className="summary" {...html(t('auto.summary'))} />
            <dl className="auto-stats" aria-label={t('auto.statsLabel')}>
              {STATS.map(([n, k]) => <div key={k}><dt>{t(k)}</dt><dd>{n}</dd></div>)}
            </dl>
            <div className="block"><b {...html(t('blk.handles'))} /><p {...html(t('auto.handles'))} /></div>
            <div className="block"><b {...html(t('blk.fits'))} /><p {...html(t('auto.fits'))} /></div>
            <p className="auto-disclose" {...html(t('auto.disclose'))} />
            <ul className="stack" aria-label="Stack">{['Python', 'openpyxl', 'PyYAML', 'Decimal', 'Excel formulas', 'pytest'].map((s) => <li key={s}>{s}</li>)}</ul>
            <div className="ctas">
              <a className="btn btn-primary" href="#automation-video" onClick={watch}><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" /></svg><span>{t('auto.watch')}</span></a>
              <a className="btn btn-ghost" href={PROJECT_URL}><span>{t('auto.explore')}</span><Arrow /></a>
              <a className="btn btn-ghost" href="#contact"><span>{t('auto.discuss')}</span></a>
            </div>
          </div>
        </article>
        <div className="caps">
          <div className="caps-head reveal">
            <h3 className="caps-h">{t('auto.capsH')}</h3>
            <p>{t('auto.capsP')}</p>
          </div>
          <ul className="caps-list">
            {CAPS.map(([k, d]) => (
              <li className="cap reveal" key={k}>
                <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
                <b>{t('cap.' + k)}</b>
                <span>{t('cap.' + k + 'D')}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
