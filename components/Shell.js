import { t } from '@/lib/content';
import { clinic, link } from '@/lib/data';
import Header from './Header';
import { WhatsAppButton } from './ui';

const schema = {
  '@context': 'https://schema.org', '@type': 'MedicalClinic', name: t.en.name, medicalSpecialty: 'Pediatric', telephone: `+${clinic.phoneIntl}`,
  address: { '@type': 'PostalAddress', streetAddress: 'Mehmoodabad #6', addressLocality: 'Karachi', addressCountry: 'PK' },
  employee: { '@type': 'Person', name: t.en.doctor, jobTitle: t.en.role },
  sameAs: [clinic.tiktok, clinic.youtube],
};
const out = { target: '_blank', rel: 'noopener noreferrer' };

export default function Shell({ lang, children }) {
  const c = t[lang];
  const f = c.footer;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <a className="skip" href="#main">{c.skip}</a>
      <Header lang={lang} />
      <main id="main">{children}</main>
      <footer className="footer">
        <div className="wrap footer-grid">
          <div className="footer-doc">
            <img src="/logo.jpg" alt="" width="104" height="104" loading="lazy" />
            <p><strong>{c.doctor}</strong><br />{c.role}</p>
          </div>
          <div>
            <h2>{f.visit}</h2>
            <p>{c.area}</p>
            {clinic.hours[lang] && <p>{clinic.hours[lang]}</p>}
            <p><a href={`tel:+${clinic.phoneIntl}`} dir="ltr">{clinic.phone}</a></p>
          </div>
          <div>
            <h2>{f.follow}</h2>
            <p><a href={clinic.tiktok} {...out}>TikTok</a></p>
            <p><a href={clinic.youtube} {...out}>YouTube</a></p>
            {clinic.facebook && <p><a href={clinic.facebook} {...out}>Facebook</a></p>}
          </div>
          <div>
            <h2>{f.parents}</h2>
            <p><a href={link(lang, '/vaccines/')}>{f.vax}</a></p>
            <p><a href={link(lang, '/guides/')}>{f.guides}</a></p>
            <p><a href={link(lang, '/contact/')}>{f.book}</a></p>
          </div>
        </div>
        <p className="wrap legal">{f.legal}</p>
      </footer>
      <div className="mobile-cta"><WhatsAppButton lang={lang} /></div>
    </>
  );
}
