import './css/navbar.css';
import { useNavbar } from '../hooks/useNavbar';
import { BrandLogo } from './shared/BrandLogo';
import { LangToggle } from './shared/LangToggle';

/** Navbar transparente usada en la página de inicio. */
export default function Navbar() {
  const { scrolled, menuOpen, toggleMenu, closeMenu, navLinks, handleNavClick } = useNavbar();

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <BrandLogo
        classes={{ root: 'nav-brand', text: 'brand-text', char: 'brand-char', group: 'brand-group' }}
      />

      {/* Hamburger button — visible only on mobile */}
      <button
        className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--open' : ''}`}
        onClick={toggleMenu}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        <span className="navbar__hamburger-line" />
        <span className="navbar__hamburger-line" />
        <span className="navbar__hamburger-line" />
      </button>

      {/* Overlay backdrop */}
      <div
        className={`navbar__overlay ${menuOpen ? 'navbar__overlay--visible' : ''}`}
        onClick={closeMenu}
      />

      <ul className={`nav-links ${menuOpen ? 'nav-links--open' : ''}`}>
        {navLinks.map(({ key, label }) => (
          <li key={key}>
            <a href={key} onClick={handleNavClick(key)}>{label}</a>
          </li>
        ))}

        {/* Lang toggle inside mobile menu */}
        <li className="nav-links__lang-mobile">
          <LangToggle className="lang-toggle" />
        </li>
      </ul>

      {/* Lang toggle desktop — visible only on larger screens */}
      <LangToggle className="lang-toggle lang-toggle--desktop" />
    </nav>
  );
}
