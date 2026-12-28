import { useEffect, useRef, useState } from 'react';
import type { ChatDemo as ChatDemoData } from '../../domain/portfolio';
import { useMessages } from '../context/locale';
import './ChatDemo.css';

const STEP_MS = 1100;
const TYPING_MS = 700;

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Plays the scripted conversation once, when it scrolls into view.
 * Reduced motion: everything is shown at once. Screen readers get the full
 * transcript in a hidden list, so the animation is never the only way to read it.
 */
export function ChatDemo({ demo }: { demo: ChatDemoData }) {
  const total = demo.messages.length;
  const [shown, setShown] = useState(() => (prefersReducedMotion() ? total : 0));
  const [typing, setTyping] = useState(false);
  const [playing, setPlaying] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const t = useMessages();

  // Start when at least half the panel is visible.
  useEffect(() => {
    if (shown === total) return;
    const element = rootRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlaying(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(element);
    return () => observer.disconnect();
    // Only on mount: replays are started by the button.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Reveal one message per step; the assistant "types" before speaking.
  useEffect(() => {
    if (!playing || shown >= total) return;
    const next = demo.messages[shown];
    const delay = shown === 0 ? 300 : STEP_MS;
    const timers: number[] = [];
    if (next.from === 'assistant') {
      timers.push(window.setTimeout(() => setTyping(true), delay - TYPING_MS + 200));
    }
    timers.push(
      window.setTimeout(() => {
        setTyping(false);
        setShown((n) => n + 1);
      }, delay + (next.from === 'assistant' ? 300 : 0)),
    );
    return () => timers.forEach(clearTimeout);
  }, [playing, shown, total, demo.messages]);

  function replay() {
    setShown(0);
    setPlaying(true);
  }

  return (
    <figure className="chat" ref={rootRef}>
      <div className="chat__panel">
        <div className="chat__header">
          <span className="chat__avatar" aria-hidden="true">IA</span>
          <div>
            <p className="chat__title">{demo.title}</p>
            <p className="chat__status">{t.chat.online}</p>
          </div>
        </div>

        <ol className="chat__messages" aria-hidden="true">
          {demo.messages.slice(0, shown).map((message, i) => (
            <li key={i} className={`chat__message chat__message--${message.from}`}>
              {message.text}
            </li>
          ))}
          {typing && (
            <li className="chat__message chat__message--assistant chat__typing">
              <span />
              <span />
              <span />
            </li>
          )}
        </ol>

        <ol className="visually-hidden">
          {demo.messages.map((message, i) => (
            <li key={i}>
              {message.from === 'user' ? `${t.chat.user}: ` : message.from === 'assistant' ? `${t.chat.assistant}: ` : ''}
              {message.text}
            </li>
          ))}
        </ol>
      </div>

      <figcaption className="chat__caption">
        {demo.caption}
        {shown === total && !prefersReducedMotion() && (
          <button type="button" className="chat__replay" onClick={replay}>
            {t.chat.replay}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
