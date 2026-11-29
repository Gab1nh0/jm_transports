import { useLang } from '../../context/language';
import '../css/flags.css';

/** Botón para alternar idioma ES/EN con su bandera. */
export function LangToggle({ className }: { className: string }) {
  const { lang, toggleLang } = useLang();
  return (
    <button className={className} onClick={toggleLang}>
      <span className={`fi fi-${lang === 'en' ? 'us' : 'pa'}`} />
      {lang === 'en' ? '  EN/ES' : '  ES/EN'}
    </button>
  );
}
