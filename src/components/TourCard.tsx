import './css/TourCard.css';
import { useNavigate } from 'react-router-dom';
import { useRef, useState, useEffect, useCallback } from 'react';
import { useLang } from '../context/language';
import { TOURS, type Tour, type TourImage } from '../data/tours';
import { whatsappUrl } from '../config/contact';

interface CarouselProps {
  images: TourImage[];
  className?: string;
}

function ImageCarousel({ images, className = '' }: CarouselProps) {
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((idx: number) => {
    setCurrent((idx + images.length) % images.length);
  }, [images.length]);

  // Autoavance solo mientras el cursor está encima
  useEffect(() => {
    if (!isHovered || images.length <= 1) return;
    intervalRef.current = setInterval(() => {
      setCurrent(prev => (prev + 1) % images.length);
    }, 1800);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isHovered, images.length]);

  const handleMouseLeave = () => {
    setIsHovered(false);
    setCurrent(0);
  };

  return (
    <div
      className={`tc-carousel ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="tc-slides"
        style={{
          width: `${images.length * 100}%`,
          transform: `translateX(-${current * (100 / images.length)}%)`,
        }}
      >
        {images.map((img, i) => (
          <div
            key={i}
            className="tc-slide"
            style={{ width: `${100 / images.length}%` }}
          >
            <img 
              className={`tc-card-img ${img.id ? `img-${img.id}` : ''}`} 
              src={img.src} 
              alt={img.alt} 
              loading="lazy" 
            />
          </div>
        ))}
      </div>

      {images.length > 1 && (
        <div className="tc-dots">
          {images.map((_, i) => (
            <button
              key={i}
              className={`tc-dot ${i === current ? 'active' : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function TourCardItem({ tour }: { tour: Tour }) {
  const navigate = useNavigate();
  const { lang, t } = useLang();
  const k = (field: string) => t(`tours.${tour.key}.${field}`);

  return (
    <div className={`tc-card ${tour.key}${tour.isTransfer ? ' tc-transfer-card' : ''}`}>
      <ImageCarousel images={tour.images} />
      <div className="tc-card-body">
        <div className="tc-card-main-info">
          {tour.isTransfer && (
            <span className="tc-transfer-badge">{lang === 'en' ? 'PRIVATE TRANSFER SERVICE' : 'SERVICIO DE TRASLADO PRIVADO'}</span>
          )}
          <h3>{k('title')}</h3>
          <div className="tc-card-meta">{k('meta')}</div>
          <p className="tc-desc">{k('desc')}</p>
          {tour.isTransfer && <p className="tc-destinations-text">{k('destinations')}</p>}
          <div className="tc-highlights">
            {Array.from({ length: tour.highlights }, (_, i) => (
              <span key={i} className="tc-hl">{k(`hl${i + 1}`)}</span>
            ))}
          </div>
        </div>
        <div className="tc-card-footer">
          <div className="tc-price-block">
            <span className="tc-label">{k('price_label')}</span>
            <strong className="tc-amount">{k('price')}</strong>
          </div>
          {tour.isTransfer ? (
            <button className="tc-btn tc-btn-transfer" onClick={() => navigate(`/booking?tour=${tour.slug}`)}>
              {lang === 'en' ? 'Book Transfer' : 'Reservar Traslado'}
            </button>
          ) : (
            <button className="tc-btn" onClick={() => navigate(`/booking?tour=${tour.slug}`)}>
              {lang === 'en' ? 'Book Now' : 'Reservar Ahora'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Tours() {
  const { lang, t } = useLang();

  return (
    <div className="tc-root" id="tc-header">
      <div className="tc-header">
        <span className="subtitle tc-yellow-subtitle">{t('tours.header.subtitle')}</span>
        <h2>{t('tours.header.title')}</h2>
        <p>{t('tours.header.desc')}</p>
      </div>

      <div className="tc-grid">
        {TOURS.map(tour => <TourCardItem key={tour.key} tour={tour} />)}

        <div className="tc-custom">
          <div className="tc-custom-icon">
            <img 
              src="https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/tour_icon.png?alt=media&token=a5665592-cc6e-4789-b099-af1685287203" 
              alt="Check Icon" 
              className="custom-appointment-svg yellow-svg"
            />
          </div>
          <h3>{lang === 'en' ? 'Need a Custom Experience?' : '¿Necesitas una Experiencia Personalizada?'}</h3>
          <p>
            {lang === 'en'
              ? 'We specialize in tailoring luxury tours for corporate retreats, family gatherings, and VIP guests.'
              : 'Nos especializamos en diseñar tours de lujo para retiros corporativos, reuniones familiares e invitados VIP.'}
          </p>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="tc-green-tornasol-btn">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" className="tc-wa-icon">
              <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
            </svg>
            {lang === 'en' ? 'Contact Support' : 'Contactar Soporte'}
          </a>
        </div>
      </div>
    </div>
  );
}