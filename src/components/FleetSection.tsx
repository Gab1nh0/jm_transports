import React, { useState, useRef } from 'react';
import { FaUsers, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules'; 
import type { Swiper as SwiperType } from 'swiper';
import { useLang } from '../context/language';
import { useNavigate } from 'react-router-dom';
import { FLEET_DATA } from '../data/fleet';
import 'swiper/css';
import 'swiper/css/pagination'; 
import './css/fleet.css';


export const FleetSection: React.FC = () => {
  const { t, lang } = useLang();
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<'all' | 'suv' | 'coaster' | 'vip'>('all');
  const swiperRef = useRef<SwiperType | null>(null);

  const handleBookVehicle = (slug: string) => {
    navigate(`/booking?tour=${slug}`);
  };

  const INCLUDED_BENEFITS = [
    t('fleet.benefit.ac'),
    t('fleet.benefit.tracking'),
    t('fleet.benefit.luggage'),
    t('fleet.benefit.water'),
    t('fleet.benefit.seats'),
    t('fleet.benefit.drivers'),
  ];

  const filteredVehicles = activeFilter === 'all' 
    ? FLEET_DATA 
    : FLEET_DATA.filter(v => v.type === activeFilter || (activeFilter === 'vip' && v.isVip));

  return (
    <section className="fleet-section" id="fleet-section">
      <div className="fleet-container">
        
        {/* ENCABEZADO */}
        <div className="fleet-header">
          <span className="subtitle">{t('fleet.header.subtitle')}</span>
          <h2>{t('fleet.header.title')}</h2>
          <p>{t('fleet.header.desc')}</p>
        </div>

        {/* FILTROS */}
        <div className="fleet-filters">
          <button className={activeFilter === 'all' ? 'active' : ''} onClick={() => setActiveFilter('all')}>
            {t('fleet.filter.all')}
          </button>
          <button className={activeFilter === 'suv' ? 'active' : ''} onClick={() => setActiveFilter('suv')}>
            {t('fleet.filter.suv')}
          </button>
          <button className={activeFilter === 'coaster' ? 'active' : ''} onClick={() => setActiveFilter('coaster')}>
            {t('fleet.filter.coaster')}
          </button>
          <button className={activeFilter === 'vip' ? 'active' : ''} onClick={() => setActiveFilter('vip')}>
            {t('fleet.filter.vip')}
          </button>
        </div>

        {/* CONTENEDOR DINÁMICO */}
        <div className="fleet-display-wrapper">
          
          {/* BOTONES DEL CARRUSEL */}
          {activeFilter === 'all' && (
            <>
              <button 
                className="carousel-arrow left" 
                onClick={() => swiperRef.current?.slidePrev()} 
                aria-label="Scroll left"
              >
                <FaChevronLeft />
              </button>
              <button 
                className="carousel-arrow right" 
                onClick={() => swiperRef.current?.slideNext()} 
                aria-label="Scroll right"
              >
                <FaChevronRight />
              </button>
            </>
          )}

          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            onBeforeInit={(swiper) => { swiperRef.current = swiper; }}
            key={activeFilter} 
            spaceBetween={24}
            speed={800}
            touchReleaseOnEdges={true}
            resistanceRatio={0.5}
            loop={activeFilter === 'all'} 
            autoplay={
              activeFilter === 'all'
                ? {
                    delay: 4000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }
                : false
            }
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            breakpoints={{
              0: { slidesPerView: 1.15, spaceBetween: 16, allowTouchMove: true },
              640: { slidesPerView: 1.6, spaceBetween: 20, allowTouchMove: true },
              850: { slidesPerView: 2.3, allowTouchMove: true },
              1100: { slidesPerView: 3.2, allowTouchMove: activeFilter === 'all' }
            }}
            className={`fleet-swiper-container ${activeFilter === 'all' ? 'is-carousel' : 'is-grid'}`}
          >
            {filteredVehicles.map((vehicle) => (
              <SwiperSlide key={vehicle.slug}>
                <div className="vehicle-card-premium">
                  {vehicle.isVip && <div className="vip-tag-badge">{t('fleet.vip.tag')}</div>}
                  
                  <div className="img-holder">
                    <img 
                      src={vehicle.image} 
                      alt={vehicle.name} 
                      loading="lazy" 
                      data-scale={vehicle.scaleGroup} 
                    />
                  </div>

                  <div className="card-details">
                    <h3>{vehicle.name}</h3>
                    <div className="passenger-count">
                      <FaUsers className="icon" />
                      <span>
                        {lang === 'en' 
                          ? `Up to ${vehicle.passengers} passengers` 
                          : `Hasta ${vehicle.passengers} pasajeros`}
                      </span>
                    </div>
                    <button className="book-vehicle-btn" onClick={() => handleBookVehicle(vehicle.slug)}>
                      {t('fleet.book.btn')}
                    </button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* SECCIÓN BENEFICIOS */}
        <div className="fleet-perks-showcase">
          <h3>{t('fleet.perks.title')}</h3>
          <div className="perks-grid">
            {INCLUDED_BENEFITS.map((benefit, idx) => (
              <div key={idx} className="perk-card-item">
                <img 
                  src="https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/check.png?alt=media&token=9ddfa5bf-b03b-4452-b878-90943868defa"
                  alt="Check Icon" 
                  className="perk-png-icon" 
                />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Nota Informativa Discreta e Integral del Cierre de Sección ── */}
        <div className="fleet-disclaimer-note">
          <p>
            {lang === 'en' 
              ? 'Images are for reference only. The assigned vehicle may vary depending on availability, the reserved category, and the specific requirements of your service.' 
              : 'Las imágenes son referenciales. El vehículo asignado puede variar según disponibilidad, la categoría reservada y los requerimientos específicos del servicio.'}
          </p>
        </div>

      </div>
    </section>
  );
};