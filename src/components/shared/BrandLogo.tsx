import { Link } from 'react-router-dom';

interface BrandLogoProps {
  /** Clases CSS de cada variante (navbar, navbar con fondo, footer). */
  classes: { root: string; text: string; char: string; group: string };
}

const BRAND = 'JM Transport';

/** Logo animado "JM Transport Group" (cada letra recibe --i para la animación). */
export function BrandLogo({ classes }: BrandLogoProps) {
  return (
    <Link to="/" className={classes.root} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      <span className={classes.text}>
        {BRAND.split('').map((char, i) => (
          <span
            key={i}
            className={classes.char}
            style={{ '--i': i } as React.CSSProperties}
          >
            {char === ' ' ? ' ' : char}
          </span>
        ))}
      </span>
      <span className={classes.group}>Group</span>
    </Link>
  );
}
