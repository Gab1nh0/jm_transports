import './css/footer.css';
import { useLang } from '../context/language';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './shared/BrandLogo';
import { useSectionNavigation } from '../hooks/useSectionNavigation';
import { COMPANY_LANDLINE, SOCIAL_LINKS, whatsappUrl } from '../config/contact';

function AccordionCol({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`footer-col footer-col--accordion ${open ? 'open' : ''}`}>
      <button className="footer-col__toggle" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <h4>{title}</h4>
        <svg className="footer-col__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      <div className="footer-col__body">{children}</div>
    </div>
  );
}

export default function Footer() {
  const { lang, t } = useLang();
  const goToSection = useSectionNavigation();
  const year = new Date().getFullYear();

  // Comparte el sitio con la hoja nativa del dispositivo o copia el enlace
  const handleShare = async () => {
    const url = window.location.origin;
    try {
      if (navigator.share) {
        await navigator.share({ title: 'JM Transport Group', url });
      } else {
        await navigator.clipboard.writeText(url);
        alert(lang === 'en' ? 'Link copied to clipboard' : 'Enlace copiado al portapapeles');
      }
    } catch {
      // El usuario canceló el diálogo de compartir: no hacer nada
    }
  };

  const toSection = (selector: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    goToSection(selector);
  };

  return (
    <footer className="footer-root">
      <div className="footer-main">

        {/* Brand */}
        <div className="footer-brand">
          <BrandLogo
            classes={{
              root: 'footer-brand__logo',
              text: 'footer-brand__text',
              char: 'footer-brand__char',
              group: 'footer-brand__group',
            }}
          />
          <span className="brand-tagline">Panama · Since 2012</span>
          <p>{t('footer.description')}</p>
        </div>

        {/* Quick Links */}
        <AccordionCol title={t('footer.quicklinks')}>
          <ul>
            <li><Link to="/terms#privacy">{t('footer.privacy')}</Link></li>
            <li><Link to="/terms">{t('footer.terms')}</Link></li>
            <li><a href="#services" onClick={toSection('#services')}>{t('footer.faq')}</a></li>
            <li><Link to="/booking?tour=corporate">{t('footer.corporate')}</Link></li>
          </ul>
        </AccordionCol>

        {/* Services */}
        <AccordionCol title={t('footer.services')}>
          <ul>
            <li><Link to="/booking?tour=airport">{t('footer.airport')}</Link></li>
            <li><a href="#tc-header" onClick={toSection('#tc-header')}>{t('footer.citytours')}</a></li>
            <li><Link to="/booking?tour=transfer">{t('footer.intercity')}</Link></li>
            <li><Link to="/booking?tour=corporate">{t('footer.events')}</Link></li>
          </ul>
        </AccordionCol>

        {/* Location */}
        <AccordionCol title={t('footer.location')}>
          <address>{t('footer.address')}</address>
          <div className="footer-phone">
            <a href={`tel:${COMPANY_LANDLINE}`}>{t('footer.phone')}</a>
          </div>
          <div className="footer-socials">
            <a className="social-btn" title="WhatsApp" aria-label="WhatsApp" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="currentColor" d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91c0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23c-1.48 0-2.93-.39-4.19-1.15l-.3-.17l-3.12.82l.83-3.04l-.2-.32a8.2 8.2 0 0 1-1.26-4.38c.01-4.54 3.7-8.24 8.25-8.24M8.53 7.33c-.16 0-.43.06-.66.31c-.22.25-.87.86-.87 2.07c0 1.22.89 2.39 1 2.56c.14.17 1.76 2.67 4.25 3.73c.59.27 1.05.42 1.41.53c.59.19 1.13.16 1.56.1c.48-.07 1.46-.6 1.67-1.18s.21-1.07.15-1.18c-.07-.1-.23-.16-.48-.27c-.25-.14-1.47-.74-1.69-.82c-.23-.08-.37-.12-.56.12c-.16.25-.64.81-.78.97c-.15.17-.29.19-.53.07c-.26-.13-1.06-.39-2-1.23c-.74-.66-1.23-1.47-1.38-1.72c-.12-.24-.01-.39.11-.5c.11-.11.27-.29.37-.44c.13-.14.17-.25.25-.41c.08-.17.04-.31-.02-.43c-.06-.11-.56-1.35-.77-1.84c-.2-.48-.4-.42-.56-.43c-.14 0-.3-.01-.47-.01"/></svg>
            </a>
            <a className="social-btn" title="Instagram" aria-label="Instagram" href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/></svg>
            </a>
            <button className="social-btn" title="Share" aria-label="Share" onClick={handleShare}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
            </button>
          </div>
        </AccordionCol>

      </div>

      <div className="footer-bottom">
        <p>
          {lang === 'en' ? (
            <>© {year} JM Transport Group Panama. <span>All rights reserved.</span></>
          ) : (
            <>© {year} JM Transport Group Panamá. <span>Todos los derechos reservados.</span></>
          )}
        </p>
      </div>
    </footer>
  );
}