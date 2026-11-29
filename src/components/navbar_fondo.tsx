import './css/navbar_fondo.css';
import { useNavbar } from '../hooks/useNavbar';
import { BrandLogo } from './shared/BrandLogo';
import { LangToggle } from './shared/LangToggle';

/** Navbar con fondo usada en las páginas internas (reservas, about, términos). */
export default function NavbarWithBackground() {
  const { scrolled, menuOpen, toggleMenu, closeMenu, navLinks, handleNavClick } = useNavbar();

  return (
    <nav className={`transport-navbar ${scrolled ? 'transport-navbar--scrolled' : ''}`}>
      <BrandLogo
        classes={{
          root: 'transport-navbar__brand',
          text: 'transport-navbar__brand-text',
          char: 'transport-navbar__brand-char',
          group: 'transport-navbar__group',
        }}
      />

      {/* Hamburger button — visible only on mobile */}
      <button
        className={`transport-navbar__hamburger ${menuOpen ? 'transport-navbar__hamburger--open' : ''}`}
        onClick={toggleMenu}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        <span className="transport-navbar__hamburger-line" />
        <span className="transport-navbar__hamburger-line" />
        <span className="transport-navbar__hamburger-line" />
      </button>

      {/* Overlay backdrop */}
      <div
        className={`transport-navbar__overlay ${menuOpen ? 'transport-navbar__overlay--visible' : ''}`}
        onClick={closeMenu}
      />

      <ul className={`transport-navbar__links ${menuOpen ? 'transport-navbar__links--open' : ''}`}>
        {navLinks.map(({ key, label }) => (
          <li key={key}>
            <a href={key} onClick={handleNavClick(key)}>{label}</a>
          </li>
        ))}

        {/* Lang toggle inside mobile menu */}
        <li className="transport-navbar__links-lang-mobile">
          <LangToggle className="transport-navbar__lang-toggle" />
        </li>
      </ul>

      {/* Lang toggle desktop — visible only on larger screens */}
      <LangToggle className="transport-navbar__lang-toggle transport-navbar__lang-toggle--desktop" />
    </nav>
  );
}
