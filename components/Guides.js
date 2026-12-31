'use client';
import { useEffect, useState } from 'react';
import { t } from '@/lib/content';
import { guideStyle } from '@/lib/data';
import { PlayButton } from './Videos';
import { WhatsAppButton } from './ui';

export default function Guides({ lang }) {
  const c = t[lang].guides;
  const [id, setId] = useState('fever');
  useEffect(() => {
    const read = () => {
      const h = window.location.hash.slice(1);
      if (guideStyle[h]) setId(h);
    };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);
  const g = c.list.find((x) => x.id === id);
  const pick = (next) => { setId(next); window.history.replaceState(null, '', `#${next}`); };

  return (
    <div className="guide">
      <div className="guide-pick" role="group" aria-label={c.pick}>
        {c.list.map((x) => <button key={x.id} className={`c-${guideStyle[x.id][0]}`} aria-pressed={x.id === id} onClick={() => pick(x.id)}>{x.name}</button>)}
      </div>
      <article aria-live="polite">
        <h2>{g.name}</h2>
        <div className="guide-cols">
          <section className="danger">
            <h3>{c.danger}</h3>
            <ul>{g.danger.map((x) => <li key={x}>{x}</li>)}</ul>
            <p>{c.rescue} <a href="tel:1122">1122</a> / {c.edhi} <a href="tel:115">115</a></p>
          </section>
          <section className="homecare">
            <h3>{c.home}</h3>
            <ul>{g.home.map((x) => <li key={x}>{x}</li>)}</ul>
          </section>
        </div>
        <p className="soon">{g.soon}</p>
        <div className="actions">
          <WhatsAppButton lang={lang} text={c.askMsg + g.name} />
          <PlayButton key={g.id} lang={lang} id={guideStyle[g.id][1]}>{c.watch}</PlayButton>
        </div>
      </article>
    </div>
  );
}
