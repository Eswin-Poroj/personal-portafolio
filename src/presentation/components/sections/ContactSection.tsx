/**
 * Contact Section - Contact Form with Honeypot
 * Formulario de contacto con prevención de spam
 */

import { useState, useEffect, type FormEvent } from 'react';
import type { SocialLink } from '../../../domain/entities/SocialLink';
import { SocialLinkRepository } from '../../../infrastructure/repositories/SocialLinkRepository';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Instagram, 
  Facebook, 
  MessageCircle, 
  Mail,
  CheckCircle2,
  XCircle,
  Copy,
  type LucideIcon
} from 'lucide-react';
import { trackEvent } from '../../utils/analytics';
import './ContactSection.css';

export function ContactSection() {
  const { elementRef, isVisible } = useIntersectionObserver({ threshold: 0.1 });
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([]);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
    website: '', // Honeypot field
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    const repository = new SocialLinkRepository();
    repository.getAll().then(setSocialLinks);
  }, []);

  const whatsappLink = socialLinks.find((link) => link.platform.toLowerCase() === 'whatsapp');
  const emailLink = socialLinks.find((link) => link.platform.toLowerCase() === 'email');
  const receiverEmail = (emailLink?.url ?? 'mailto:eswinstuardporojcastro@gmail.com').replace('mailto:', '');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(receiverEmail);
      setEmailCopied(true);
      trackEvent('contact_copy_email', { source: 'contact_section' });
      setTimeout(() => setEmailCopied(false), 2500);
    } catch {
      setStatus('error');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Honeypot check
    if (formState.website) {
      trackEvent('contact_spam_detected', { source: 'honeypot' });
      return;
    }

    setStatus('loading');
    trackEvent('contact_submit_attempt', { source: 'contact_form' });

    const subject = `Nuevo proyecto desde portafolio - ${formState.name}`;
    const body = [
      `Nombre: ${formState.name}`,
      `Email: ${formState.email}`,
      '',
      'Mensaje:',
      formState.message,
    ].join('\n');

    const mailtoUrl = `mailto:${receiverEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
    trackEvent('contact_submit_mailto_opened', { source: 'contact_form' });

    setStatus('success');
    setFormState({ name: '', email: '', message: '', website: '' });

    setTimeout(() => setStatus('idle'), 5000);
  };

  // Map icon names to Lucide components
  const socialIcons: Record<string, LucideIcon> = {
    github: Github,
    linkedin: Linkedin,
    twitter: Twitter,
    instagram: Instagram,
    facebook: Facebook,
    whatsapp: MessageCircle,
    email: Mail,
  };

  return (
    <section id="contact" className="section contact-section" ref={elementRef}>
      <div className="container">
        <div className={`section-header ${isVisible ? 'visible' : ''}`}>
          <h2 className="section-title">Contacto</h2>
          <p className="section-subtitle">
            ¿Tienes un proyecto en mente? ¡Hablemos!
          </p>
        </div>

        <div className={`contact-content ${isVisible ? 'visible' : ''}`}>
          {/* Contact Form */}
          <div className="contact-form-wrapper">
            <div className="contact-form-intro">
              <h3>Cuentame tu idea</h3>
              <p>Te respondere por correo en menos de 24 horas con una propuesta inicial.</p>
            </div>

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  Nombre *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-input"
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
                  }
                  required
                  disabled={status === 'loading'}
                />
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-input"
                  value={formState.email}
                  onChange={(e) =>
                    setFormState({ ...formState, email: e.target.value })
                  }
                  required
                  disabled={status === 'loading'}
                />
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  Mensaje *
                </label>
                <textarea
                  id="message"
                  name="message"
                  className="form-textarea"
                  rows={5}
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                  required
                  disabled={status === 'loading'}
                ></textarea>
              </div>

              {/* Honeypot field - hidden from users */}
              <div className="visually-hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  type="text"
                  id="website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formState.website}
                  onChange={(e) =>
                    setFormState({ ...formState, website: e.target.value })
                  }
                />
              </div>

              <button
                type="submit"
                className="btn-submit"
                disabled={status === 'loading'}
              >
                {status === 'loading' ? 'Abriendo correo...' : 'Enviar Propuesta'}
              </button>

              <p className="form-helper">
                Este formulario abre tu cliente de correo con el mensaje prellenado.
              </p>

              <div className="form-fallback-actions" aria-label="acciones de respaldo">
                <button type="button" className="fallback-action-btn" onClick={copyEmail}>
                  <Copy size={18} strokeWidth={2} />
                  <span>{emailCopied ? 'Email copiado' : 'Copiar email'}</span>
                </button>
                {emailLink && (
                  <a
                    href={emailLink.url}
                    className="fallback-action-btn"
                    onClick={() => trackEvent('contact_direct_email_click', { source: 'form_fallback' })}
                  >
                    <Mail size={18} strokeWidth={2} />
                    <span>Abrir email directo</span>
                  </a>
                )}
              </div>

              {status === 'success' && (
                <div className="form-message success" role="status" aria-live="polite">
                  <CheckCircle2 size={20} strokeWidth={2} /> Correo preparado correctamente. Solo confirma el envio.
                </div>
              )}

              {status === 'error' && (
                <div className="form-message error" role="alert" aria-live="assertive">
                  <XCircle size={20} strokeWidth={2} /> Error al enviar. Intenta de nuevo.
                </div>
              )}
            </form>
          </div>

          {/* Social Links */}
          <div className="contact-info">
            <h3 className="contact-info-title">O encuéntrame en:</h3>

            <div className="contact-quick-actions">
              {whatsappLink && (
                <a
                  href={whatsappLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="quick-action quick-action-whatsapp"
                  onClick={() => trackEvent('contact_whatsapp_click', { source: 'quick_action' })}
                >
                  <MessageCircle size={20} strokeWidth={2} />
                  <span>WhatsApp Directo</span>
                </a>
              )}
              {emailLink && (
                <a
                  href={emailLink.url}
                  className="quick-action quick-action-email"
                  onClick={() => trackEvent('contact_direct_email_click', { source: 'quick_action' })}
                >
                  <Mail size={20} strokeWidth={2} />
                  <span>Email Directo</span>
                </a>
              )}
            </div>

            <div className="contact-social-links">
              {socialLinks.map((link) => {
                // Use the 'icon' field from mockData, not 'platform'
                const IconComponent = socialIcons[link.icon] || Mail;
                return (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-link"
                    aria-label={link.ariaLabel}
                  >
                    <span className="contact-social-icon">
                      <IconComponent size={24} strokeWidth={2} />
                    </span>
                    <span className="contact-social-name">
                      {link.platform.charAt(0).toUpperCase() + link.platform.slice(1)}
                    </span>
                    <span className="contact-social-username">
                      {(link.username ?? '').length >= 15 ? (link.username ?? '').slice(0, 15) + '...' : (link.username ?? '')}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
