import { t } from '@/lib/content';
import { clinic, guideStyle, link, serviceStyle } from '@/lib/data';
import BookingForm from './BookingForm';
import Guides from './Guides';
import VaccinePlanner from './VaccinePlanner';
import { PlayButton, TikTok, VideoGallery, VideoRow } from './Videos';
import { Icon, PageHead, ServiceTiles, WhatsAppButton } from './ui';

export function Home({ lang }) {
  const c = t[lang];
  const h = c.home;
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>{h.h1}</h1>
            <p className="lead">{h.lead}</p>
            <div className="nameplate">
              <span>{h.yourDoctor}</span>
              <strong>{c.doctor}</strong>
              <span>{c.creds}</span>
            </div>
            <div className="actions">
              <WhatsAppButton lang={lang} className="btn-yellow" />
              <PlayButton lang={lang} id="OfKbFp7wWAw" className="btn btn-white">{h.inside}</PlayButton>
            </div>
          </div>
          <div className="hero-art">
            <span className="blob b1" /><span className="blob b2" /><span className="blob b3" /><span className="blob b4" />
            <img src="/logo.jpg" alt={c.logoAlt} width="460" height="460" />
          </div>
        </div>
      </section>

      <section className="wrap block">
        <h2>{h.worry}</h2>
        <div className="worry">
          {c.guides.list.map((g) => <a key={g.id} href={link(lang, `/guides/#${g.id}`)} className={`c-${guideStyle[g.id][0]}`}>{g.name}</a>)}
        </div>
      </section>

      <section className="wrap block">
        <h2>{h.services}</h2>
        <ServiceTiles lang={lang} />
      </section>

      <section className="doctor">
        <div className="wrap doctor-grid">
          <div>
            <p className="meet">{h.meet}</p>
            <h2>{c.doctor}</h2>
            <p className="creds">{c.creds}</p>
            <p>{h.about}</p>
            <WhatsAppButton lang={lang} className="btn-yellow">{h.bookDoctor}</WhatsAppButton>
          </div>
          <VideoRow lang={lang} ids={['lPcSq6jjOMg']} />
        </div>
      </section>

      <section className="wrap block">
        <div className="block-head">
          <h2>{h.watch}</h2>
          <a href={link(lang, '/videos/')}>{h.all}</a>
        </div>
        <VideoRow lang={lang} ids={['zQzZu6Fcv88', 'U0zck357Zps', '0cUbpE6fbvo']} />
      </section>

      <section className="vax-band">
        <div className="wrap vax-teaser">
          <div>
            <h2>{h.vaxTitle}</h2>
            <p>{h.vaxText}</p>
            <a className="btn" href={link(lang, '/vaccines/')}>{h.vaxBtn}</a>
          </div>
          <div className="mini-ruler" aria-hidden="true">{h.ruler.map((x) => <span key={x}>{x}</span>)}</div>
        </div>
      </section>

      <section className="wrap block">
        <h2>{c.videos.tiktok}</h2>
        <TikTok lang={lang} />
      </section>

      <section className="wrap block faq">
        <h2>{h.faq}</h2>
        <div>{c.faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>
    </>
  );
}

export function Services({ lang }) {
  const s = t[lang].services;
  return (
    <>
      <PageHead title={s.title} tone="blue">{s.intro}</PageHead>
      <div className="wrap block service-list">
        {s.list.map((x) => (
          <section key={x.id} id={x.id} className={`service c-${serviceStyle[x.id][0]}`}>
            <span className="tile-icon"><Icon name={serviceStyle[x.id][1]} /></span>
            <div>
              <h2>{x.name}</h2>
              <p>{x.detail}</p>
              <p><b>{s.bring}</b> {x.bring}</p>
            </div>
            <WhatsAppButton lang={lang} className="btn-line btn-small" text={s.askMsg + x.name}>{s.ask}</WhatsAppButton>
          </section>
        ))}
      </div>
    </>
  );
}

export function Vaccines({ lang }) {
  const v = t[lang].vaccines;
  return (
    <>
      <PageHead title={v.title} tone="teal">{v.intro}</PageHead>
      <div className="wrap block">
        <VaccinePlanner lang={lang} />
        <div className="note">
          <h2>{v.noteTitle}</h2>
          <p>{v.note1a} <a href="https://www.epi.gov.pk/immunization-schedule/" target="_blank" rel="noopener noreferrer">{v.noteLink}</a>{lang === 'ur' ? '۔' : '.'} {v.note1b} <a href="tel:1166">1166</a></p>
          <p>{v.note2}</p>
        </div>
      </div>
    </>
  );
}

export function Videos({ lang }) {
  const v = t[lang].videos;
  return (
    <>
      <PageHead title={v.title} tone="coral">{v.intro}</PageHead>
      <div className="wrap block"><VideoGallery lang={lang} /></div>
      <section className="wrap block">
        <h2>{v.tiktok}</h2>
        <TikTok lang={lang} />
      </section>
    </>
  );
}

export function GuidesPage({ lang }) {
  const g = t[lang].guides;
  return (
    <>
      <PageHead title={g.title} tone="green">{g.intro}</PageHead>
      <div className="wrap block">
        <Guides lang={lang} />
        <p className="fine">{g.fine}</p>
      </div>
    </>
  );
}

export function Contact({ lang }) {
  const c = t[lang];
  const k = c.contact;
  const q = encodeURIComponent('Mehmoodabad No 6, Karachi');
  return (
    <>
      <PageHead title={k.title} tone="purple">{k.intro}</PageHead>
      <div className="wrap block contact-grid">
        <BookingForm lang={lang} />
        <aside>
          <h2>{k.find}</h2>
          <p><strong>{c.doctor}</strong>{lang === 'ur' ? '،' : ','} {c.role}</p>
          <p>{c.area}</p>
          <p>{clinic.hours[lang] || k.hours}</p>
          <p><a href={`tel:+${clinic.phoneIntl}`} dir="ltr">{clinic.phone}</a></p>
          <iframe className="map" title={k.map} src={`https://www.google.com/maps?q=${q}&z=15&hl=${lang}&output=embed`} loading="lazy" />
          <p className="fine">{k.mapNote}</p>
        </aside>
      </div>
    </>
  );
}
