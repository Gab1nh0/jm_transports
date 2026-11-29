import './css/about_us.css';
import './css/terms.css';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbarwhite from '../components/navbar_fondo.tsx';
import Footer from '../components/footer.tsx';
import { useLang } from '../context/language';
import { TERMS_CONTENT, TERMS_LAST_UPDATED } from '../data/terms';
import { COMPANY_EMAIL, COMPANY_WHATSAPP_DISPLAY, whatsappUrl } from '../config/contact';

export default function Terms() {
  const { lang } = useLang();
  const { hash } = useLocation();

  // Al entrar: ir arriba, o a la sección indicada en el hash (ej. /terms#privacy)
  useEffect(() => {
    const target = hash ? document.querySelector(hash) : null;
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [hash]);

  return (
    <>
      <Navbarwhite />
      <div className="ab-luxury-viewport">
        <section className="ab-hero-canvas terms-hero">
          <div className="ab-canvas-container">
            <span className="ab-meta-tag">{lang === 'en' ? 'Legal' : 'Legal'}</span>
            <h1 className="ab-massive-display">
              {lang === 'en' ? (
                <>TERMS & <span className="ab-stroke-text">CONDITIONS</span></>
              ) : (
                <>TÉRMINOS Y <span className="ab-stroke-text">CONDICIONES</span></>
              )}
            </h1>
            <p className="terms-updated">
              {lang === 'en' ? 'Last updated: ' : 'Última actualización: '}
              {TERMS_LAST_UPDATED[lang]}
            </p>
          </div>
        </section>

        <section className="terms-body">
          <div className="ab-canvas-container">
            {TERMS_CONTENT[lang].map(section => (
              <article key={section.id} id={section.id} className="terms-section">
                <h2>{section.title}</h2>
                {section.paragraphs.map((text, i) => <p key={i}>{text}</p>)}
              </article>
            ))}

            <article id="contacto" className="terms-section">
              <h2>{lang === 'en' ? 'Contact' : 'Contacto'}</h2>
              <p>
                {lang === 'en'
                  ? 'For questions about these terms, contact us via WhatsApp at '
                  : 'Para consultas sobre estos términos, contáctanos por WhatsApp al '}
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">{COMPANY_WHATSAPP_DISPLAY}</a>
                {lang === 'en' ? ' or by email at ' : ' o por correo a '}
                <a href={`mailto:${COMPANY_EMAIL}`}>{COMPANY_EMAIL}</a>.
              </p>
            </article>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
