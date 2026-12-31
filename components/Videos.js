'use client';
import { useEffect, useRef, useState } from 'react';
import { captions } from '@/lib/captions';
import { t } from '@/lib/content';
import { clinic, videos } from '@/lib/data';

const HOST = 'https://www.youtube-nocookie.com';

function Player({ lang, video, onClose }) {
  const dialog = useRef(null);
  const frame = useRef(null);
  const [time, setTime] = useState(0);
  const cues = captions[video.id];
  const cue = cues?.find(([from, to]) => time >= from && time < to);

  useEffect(() => { dialog.current.showModal(); }, []);

  // YouTube labels the clinic's Urdu speech as Hindi and can lay automatic Hindi
  // subtitles over the video. Switch those off, and follow the time for our Urdu ones.
  useEffect(() => {
    const send = (msg) => frame.current?.contentWindow?.postMessage(JSON.stringify({ id: video.id, channel: 'widget', ...msg }), HOST);
    const hideAuto = () => {
      send({ event: 'command', func: 'setOption', args: ['captions', 'track', {}] });
      send({ event: 'command', func: 'unloadModule', args: ['captions'] });
    };
    const onMessage = (e) => {
      if (e.origin !== HOST || e.source !== frame.current?.contentWindow) return;
      let data;
      try { data = JSON.parse(e.data); } catch { return; }
      if (typeof data.info?.currentTime === 'number') setTime(data.info.currentTime);
      if (['onReady', 'initialDelivery', 'onApiChange'].includes(data.event) || data.info?.playerState === 1) hideAuto();
    };
    window.addEventListener('message', onMessage);
    const hello = setInterval(() => send({ event: 'listening' }), 500);
    return () => { window.removeEventListener('message', onMessage); clearInterval(hello); };
  }, [video.id]);

  return (
    <dialog ref={dialog} className="player" aria-label={video[lang]} onCancel={onClose} onClose={onClose} onClick={(e) => e.target === dialog.current && onClose()}>
      <div className="player-in">
        <div className="player-bar">
          <strong>{video[lang]}</strong>
          <button onClick={onClose}>{t[lang].close}</button>
        </div>
        <iframe
          ref={frame}
          src={`${HOST}/embed/${video.id}?autoplay=1&rel=0&enablejsapi=1&hl=${lang}&cc_lang_pref=ur&cc_load_policy=0`}
          title={video[lang]}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
        {cues && <p className="caption ur" lang="ur" dir="rtl">{cue ? cue[2] : '\u00a0'}</p>}
        <a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer">{t[lang].videos.youtube}</a>
      </div>
    </dialog>
  );
}

function Card({ lang, video, onPlay }) {
  return (
    <button className="vcard" onClick={() => onPlay(video)}>
      <span className="thumb">
        <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy" width="480" height="360" />
        <span className="play" aria-hidden="true" />
      </span>
      <strong><span className="sr">{t[lang].videos.play} </span>{video[lang]}</strong>
      {lang === 'en' && <span className="ur" lang="ur" dir="rtl">{video.ur}</span>}
    </button>
  );
}

export function VideoRow({ lang, ids }) {
  const [playing, setPlaying] = useState(null);
  return (
    <>
      <div className="vgrid">{ids.map((id) => <Card key={id} lang={lang} video={videos.find((v) => v.id === id)} onPlay={setPlaying} />)}</div>
      {playing && <Player lang={lang} video={playing} onClose={() => setPlaying(null)} />}
    </>
  );
}

export function PlayButton({ lang, id, children, className = 'btn btn-line' }) {
  const [on, setOn] = useState(false);
  return (
    <>
      <button className={className} onClick={() => setOn(true)}>{children}</button>
      {on && <Player lang={lang} video={videos.find((v) => v.id === id)} onClose={() => setOn(false)} />}
    </>
  );
}

export function VideoGallery({ lang }) {
  const c = t[lang].videos;
  const [topic, setTopic] = useState('all');
  const [playing, setPlaying] = useState(null);
  const shown = videos.filter((v) => topic === 'all' || v.topic === topic);
  return (
    <>
      <div className="chips" role="group" aria-label={c.filter}>
        {Object.entries(c.topics).map(([k, label]) => <button key={k} aria-pressed={k === topic} onClick={() => setTopic(k)}>{label}</button>)}
      </div>
      <p className="count" aria-live="polite">{c.count(shown.length)}</p>
      <div className="vgrid">{shown.map((v) => <Card key={v.id} lang={lang} video={v} onPlay={setPlaying} />)}</div>
      {playing && <Player lang={lang} video={playing} onClose={() => setPlaying(null)} />}
    </>
  );
}

export function TikTok({ lang }) {
  const c = t[lang].videos;
  return (
    <div className="tiktok">
      <iframe src={clinic.tiktokEmbed} title={c.tiktok} loading="lazy" allow="encrypted-media; fullscreen" />
      <a className="btn btn-line" href={clinic.tiktok} target="_blank" rel="noopener noreferrer">{c.tiktokBtn}</a>
    </div>
  );
}
