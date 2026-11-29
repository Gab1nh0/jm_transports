import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../context/language';
import { useSectionNavigation } from './useSectionNavigation';

/**
 * Lógica compartida por las dos variantes de la barra de navegación
 * (transparente en Home y con fondo en las páginas internas).
 */
export function useNavbar() {
  const { t } = useLang();
  const navigate = useNavigate();
  const goToSection = useSectionNavigation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Bloquea el scroll del body mientras el menú móvil está abierto
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const navLinks = [
    { key: '/', label: t('nav.home') },
    { key: '#tc-header', label: t('nav.tours') },
    { key: '#fleet-section', label: t('nav.fleet') },
    { key: '/booking', label: t('nav.booking') },
    { key: '/about-us', label: t('nav.about') },
  ];

  const handleNavClick = (key: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMenuOpen(false);

    if (key.startsWith('#')) {
      goToSection(key);
      return;
    }

    navigate(key);
  };

  return {
    scrolled,
    menuOpen,
    toggleMenu: () => setMenuOpen(open => !open),
    closeMenu: () => setMenuOpen(false),
    navLinks,
    handleNavClick,
  };
}
