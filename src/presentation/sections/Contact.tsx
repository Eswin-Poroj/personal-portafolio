import { useState } from 'react';
import type { ContactLink } from '../../domain/portfolio';
import { trackEvent } from '../../shared/analytics';
import { useMessages } from '../context/locale';
import './Contact.css';

type CopyState = 'idle' | 'copied' | 'failed';

export function Contact({ links, cvUrl }: { links: ContactLink[]; cvUrl: string }) {
  const email = links.find((link) => link.kind === 'email');
  const others = links.filter((link) => link.kind !== 'email');
  const [copy, setCopy] = useState<CopyState>('idle');
  const t = useMessages();
  const { id } = t.sections.contact;

  async function copyEmail() {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email.handle);
      setCopy('copied');
      trackEvent('contact_copy_email');
    } catch {
      setCopy('failed');
    }
    window.setTimeout(() => setCopy('idle'), 2500);
  }

  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="section__title">
        {t.contact.title}
      </h2>
      <p className="contact__lead">{t.contact.lead}</p>

      {email && (
        <div className="contact__actions">
          <a className="button" href={email.url} onClick={() => trackEvent('contact_email_click')}>
            {t.contact.write}
          </a>
          <button type="button" className="button button--quiet" onClick={copyEmail} aria-describedby="copy-status">
            {copy === 'copied' ? t.contact.copied : t.contact.copy}
          </button>
          <a className="button button--quiet" href={cvUrl} download onClick={() => trackEvent('cv_download', { source: 'contact' })}>
            {t.downloadCv}
          </a>
        </div>
      )}
      <p id="copy-status" className="contact__status" role="status">
        {copy === 'failed' && email ? t.contact.copyFailed(email.handle) : ''}
      </p>

      <ul className="contact__links">
        {email && (
          <li>
            <span className="contact__label">{email.label}</span>
            <a href={email.url}>{email.handle}</a>
          </li>
        )}
        {others.map((link) => (
          <li key={link.kind}>
            <span className="contact__label">{link.label}</span>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('contact_link_click', { kind: link.kind })}
            >
              {link.handle}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
