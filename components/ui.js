import { t } from '@/lib/content';
import { link, serviceStyle, whatsapp } from '@/lib/data';

const paths = {
  steth: <><path d="M6 3v6a5 5 0 0 0 10 0V3" /><path d="M11 14v2a5 5 0 0 0 10 0v-2" /><circle cx="21" cy="12" r="2" /></>,
  heart: <path d="M12 20S3 14.5 3 8.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 9 1.5C21 14.5 12 20 12 20Z" />,
  cloud: <><path d="M7 15a4 4 0 0 1 .5-8A5.500 5.500 0 0 1 18 8.500 3.300 3.300 0 0 1 17.500 15Z" /><path d="M8 19v1M12 18v3M16 19v1" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" /></>,
  scale: <><rect x="3" y="4" width="18" height="17" rx="4" /><path d="M8 11a4 4 0 0 1 8 0ZM12 11l1.500-2" /></>,
  pulse: <path d="M2 12h5l2-6 4 13 3-7h6" />,
  drop: <path d="M12 3s7 7 7 11.500a7 7 0 0 1-14 0C5 10 12 3 12 3Z" />,
  pill: <><rect x="2" y="8" width="20" height="8" rx="4" transform="rotate(-40 12 12)" /><path d="m9.500 9 5 6" /></>,
};

export function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export function WhatsAppButton({ lang, children, className = '', text }) {
  return (
    <a className={`btn ${className}`} href={whatsapp(text || t[lang].waDefault)} target="_blank" rel="noopener noreferrer">
      {children || t[lang].book}
    </a>
  );
}

export function PageHead({ title, children, tone }) {
  return (
    <section className={`pagehead tone-${tone}`}>
      <div className="wrap">
        <h1>{title}</h1>
        <p>{children}</p>
      </div>
    </section>
  );
}

export function ServiceTiles({ lang }) {
  return (
    <ul className="tiles">
      {t[lang].services.list.map((s) => (
        <li key={s.id}>
          <a href={link(lang, `/services/#${s.id}`)} className={`tile c-${serviceStyle[s.id][0]}`}>
            <span className="tile-icon"><Icon name={serviceStyle[s.id][1]} /></span>
            <strong>{s.name}</strong>
            <span>{s.short}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
