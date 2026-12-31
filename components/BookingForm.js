'use client';
import { useState } from 'react';
import { t } from '@/lib/content';
import { whatsapp } from '@/lib/data';

export default function BookingForm({ lang }) {
  const c = t[lang].contact;
  const list = t[lang].services.list;
  const [f, setF] = useState({ parent: '', age: '', reason: list[0].name, day: '', note: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const text = [c.msg.hello, ...['parent', 'age', 'reason', 'day', 'note'].filter((k) => f[k]).map((k) => `${c.msg[k]}: ${f[k]}`)].join('\n');

  const submit = (e) => {
    e.preventDefault();
    window.open(whatsapp(text), '_blank', 'noopener');
  };

  return (
    <form className="booking" onSubmit={submit}>
      <div className="fields">
        <label>{c.parent}<input required autoComplete="name" value={f.parent} onChange={set('parent')} /></label>
        <label>{c.age}<input required placeholder={c.agePh} value={f.age} onChange={set('age')} /></label>
        <label>{c.reason}
          <select value={f.reason} onChange={set('reason')}>
            {list.map((s) => <option key={s.id}>{s.name}</option>)}
            <option>{c.other}</option>
          </select>
        </label>
        <label>{c.day}<input placeholder={c.dayPh} value={f.day} onChange={set('day')} /></label>
        <label className="full">{c.note}<textarea rows="3" value={f.note} onChange={set('note')} /></label>
      </div>
      <div className="preview"><span>{c.preview}</span><p>{text}</p></div>
      <button className="btn" type="submit">{c.send}</button>
      <p className="fine">{c.fine}</p>
    </form>
  );
}
