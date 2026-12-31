'use client';
import { useState } from 'react';
import { t } from '@/lib/content';
import { vaccineTiming, whatsapp } from '@/lib/data';

const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

function visitDate(dob, visit) {
  const [y, m, d] = dob.split('-').map(Number);
  if (visit.months) {
    // Keep to the last day of a short month, so 31 May + 9 months is 28 Feb.
    const last = new Date(y, m - 1 + visit.months + 1, 0).getDate();
    return new Date(y, m - 1 + visit.months, Math.min(d, last));
  }
  return new Date(y, m - 1, d + visit.days);
}

export default function VaccinePlanner({ lang }) {
  const c = t[lang].vaccines;
  const [dob, setDob] = useState('');
  const nice = (d) => d.toLocaleDateString(lang === 'ur' ? 'ur-PK-u-nu-latn' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const today = iso(new Date());
  const valid = /^\d{4}-\d{2}-\d{2}$/.test(dob) && dob >= '2000-01-01' && dob <= today;
  const dates = valid ? vaccineTiming.map((v) => visitDate(dob, v)) : [];
  const next = dates.findIndex((d) => iso(d) >= today);

  let message = c.choose;
  if (dob && !valid) message = c.invalid;
  if (valid) message = next === -1 ? c.done : `${c.nextVisit} ${c.visits[next].age}, ${nice(dates[next])}`;
  if (lang === 'ur') message = message.replace(', ', '، ');

  return (
    <div className="planner">
      <div className="planner-form">
        <label htmlFor="dob">{c.dob}</label>
        <input id="dob" type="date" max={today} suppressHydrationWarning value={dob} onChange={(e) => setDob(e.target.value)} />
        <p className="planner-msg" aria-live="polite">{message}</p>
        {valid && next > -1 && (
          <a className="btn" target="_blank" rel="noopener noreferrer" href={whatsapp(c.askMsg(c.visits[next].age, nice(dates[next])))}>{c.ask}</a>
        )}
        <p className="fine">{c.privacy}</p>
      </div>
      <ol className="ruler">
        {c.visits.map((v, i) => (
          <li key={v.age} className={valid && i === next ? 'is-next' : ''}>
            <div className="ruler-age">{v.age}</div>
            <div>
              {valid && <p className="ruler-date">{nice(dates[i])}{i === next && <b>{c.next}</b>}{(next === -1 || i < next) && <i>{c.passed}</i>}</p>}
              <ul className="vax">{v.vaccines.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="fine">{v.protects}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
