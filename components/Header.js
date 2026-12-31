'use client';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { t } from '@/lib/content';
import { link } from '@/lib/data';
import { WhatsAppButton } from './ui';

export default function Header({ lang }) {
  const path = usePathname().replace(/\/?$/, '/');
  const [open, setOpen] = useState(false);
  const c = t[lang];
  const plain = path.replace(/^\/ur\//, '/'); // the same page, without the language part
  const other = lang === 'ur' ? 'en' : 'ur';
  // Keep the chosen guide when switching language.
  const keepHash = (e) => { e.currentTarget.href = link(other, plain) + window.location.hash; };

  return (
    <header className="header">
      <div className="wrap header-row">
        <a href={link(lang, '/')} className="brand">
          <img src="/logo.jpg" alt="" width="56" height="56" />
          <span>{c.name}<small>{c.doctor}</small></span>
        </a>
        <nav id="nav" className={open ? 'nav open' : 'nav'} aria-label={c.mainNav}>
          {Object.entries(c.nav).map(([key, label]) => (
            <a key={key} href={link(lang, `/${key}/`)} aria-current={plain === `/${key}/` ? 'page' : undefined}>{label}</a>
          ))}
          <WhatsAppButton lang={lang} className="btn-small">{c.bookShort}</WhatsAppButton>
        </nav>
        <div className="header-tools">
          <a className="lang" href={link(other, plain)} onClick={keepHash} lang={other} hrefLang={other}>{lang === 'ur' ? 'English' : 'اردو'}</a>
          <button className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? c.close : c.menu}</button>
        </div>
      </div>
    </header>
  );
}
