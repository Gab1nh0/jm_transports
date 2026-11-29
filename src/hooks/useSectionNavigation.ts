import { useNavigate } from 'react-router-dom';

/**
 * Devuelve una función para ir a una sección de la Home (ej. "#tc-header").
 * Si la sección ya está en pantalla hace scroll; si no, navega a "/" y
 * App.tsx hace el scroll al montar (vía location.state.scrollTo).
 */
export function useSectionNavigation() {
  const navigate = useNavigate();

  return (selector: string) => {
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate('/', { state: { scrollTo: selector } });
    }
  };
}
