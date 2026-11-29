# JM Transport Group

Sitio web de JM Transport Group (transporte privado, traslados al aeropuerto y tours en Panamá).
Hecho con React 19 + TypeScript + Vite y desplegado en Firebase Hosting.

## Desarrollo

```bash
npm install
npm run dev       # servidor local con recarga en caliente
npm run lint      # revisa el código con ESLint
npm run build     # compila TypeScript y genera dist/
npm run preview   # sirve dist/ localmente
```

## Despliegue

Cada push/merge a `main` se compila y publica automáticamente en Firebase Hosting
(`.github/workflows/firebase-hosting-merge.yml`). Los pull requests generan una
vista previa (`firebase-hosting-pull-request.yml`).

## Estructura

```
src/
├── main.tsx              Rutas de la app (/, /booking, /about-us, /terms)
├── App.tsx               Página de inicio (arma las secciones)
├── config/contact.ts     WhatsApp, teléfono, correo y redes sociales (un solo lugar)
├── i18n/translations.ts  Textos en español e inglés
├── context/              Proveedor de idioma (LanguageProvider) y hook useLang()
├── data/                 Datos de flota, tours y términos y condiciones
├── hooks/                Lógica reutilizable (navbar, navegación a secciones)
├── components/           Secciones y piezas de la UI
│   ├── shared/           Logo y selector de idioma usados por varias barras
│   └── css/
└── pages/                Páginas completas (reservas, about, términos)
    └── css/
```

### Tareas comunes

- **Cambiar el número de WhatsApp o una red social:** `src/config/contact.ts`.
- **Agregar un vehículo:** `src/data/fleet.ts` (aparece en la sección de flota y en el formulario de reservas).
- **Agregar un tour:** `src/data/tours.ts` + sus textos `tours.<key>.*` en `src/i18n/translations.ts`.
- **Editar los términos y condiciones:** `src/data/terms.ts`.
