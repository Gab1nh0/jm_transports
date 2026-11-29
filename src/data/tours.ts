// Catálogo de tours. Lo usan las tarjetas de tours (Home) y el formulario de reservas.

export interface TourImage {
  src: string;
  alt: string;
  /** Clase extra opcional (img-<id>) para ajustes de encuadre en CSS */
  id?: string;
}

export interface Tour {
  /** Prefijo de las claves de traducción (tours.<key>.*) y clase CSS de la tarjeta */
  key: string;
  /** Identificador usado en /booking?tour=<slug> */
  slug: string;
  /** Valor que se preselecciona/envía desde el formulario de reservas */
  bookingName: string;
  /** Número de highlights (tours.<key>.hl1 … hlN) */
  highlights: number;
  images: TourImage[];
  /** Tarjeta de traslado (badge + botón distinto) */
  isTransfer?: boolean;
}

const sanBlasImages = [
  { src: 'https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/tour%2FSanblas1.webp?alt=media&token=502492ba-79c1-4fa2-9d63-e1f72092d8d0', alt: 'San Blas Islands' },
  { src: 'https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/tour%2FSanblas2.webp?alt=media&token=122d9a06-c962-4756-b7a6-10a2c4c7094e', alt: 'San Blas turquoise water' },
  { src: 'https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/tour%2FSanblas3.jpg?alt=media&token=8ba9aaef-b449-4f7c-950f-6668806f6b93', alt: 'Guna Yala village' },
];

const monkeyImages = [
  { id: 'monkey-1', src: 'https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/tour%2Fmonkey1.avif?alt=media&token=6701ca68-1169-4868-9db0-07dbe0839056', alt: 'Monkey on tree' },
  { src: 'https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/tour%2Fmonkey2.jpg?alt=media&token=495e2e95-f44b-4e6b-a0b2-4f4abe1aafbb', alt: 'Howler monkey' },
  { id: 'monkey-3', src: 'https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/tour%2Fmonkey3.jpg?alt=media&token=95bb24bc-6ef5-48b1-837d-525d8dd8cd3d', alt: 'Howler monkey'},
];

const cityImages = [
  { src: 'https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/tour%2Ftourpanama1.webp?alt=media&token=80f0f899-7e29-495b-b9f3-5b95c7b5e828', alt: 'Miraflores Locks' },
  { src: 'https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/tour%2Ftourpanama2.jpg?alt=media&token=27d424c7-ed8f-485c-8ad8-17a1a141ad50', alt: 'Panama City skyline' },
  { src: 'https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/tour%2Ftourpanama3.jpg?alt=media&token=f9d864ea-f8db-4cd2-ac35-5531edf1cdad', alt: 'Casco Antiguo' },
];

const portobeloImages = [
  { src: 'https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/tour%2FPortebelo1.jpg?alt=media&token=19a1838e-819f-4713-b57e-52f5e29f4058', alt: 'Portobelo Forts' },
  { src: 'https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/tour%2Fportobelo2.jpg?alt=media&token=eab93003-7576-47e4-9475-b55c74308f46', alt: 'Portobelo Culture' },
  { src: 'https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/tour%2Fportobelo3.webp?alt=media&token=eb84b355-fd9b-4e28-8e54-1a56fd5c44c2', alt: 'Portobelo Coastline' },
];

const colonImages = [
  { src: 'https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/tour%2Fcolon1.jpg?alt=media&token=78e302f3-48ca-4602-8c3d-20008385a907', alt: 'Colón Histórico Tour' },
  { src: 'https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/tour%2Fcolon2.png?alt=media&token=91c488f1-dcc6-4539-b4ae-e174863d3e07', alt: 'San Lorenzo' },
  { src: 'https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/tour%2Fcolon3.webp?alt=media&token=376dfdcd-349a-436c-ad25-8352c24561bc', alt: 'Agua Clara Locks' },
];

const playasImages = [
  { src: 'https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/tour%2Fplaya1.jpg?alt=media&token=d36c0fac-0e84-4957-b1ac-c0d4cf5a0f5a', alt: 'Playa Tour Buenaventura' },
  { src: 'https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/tour%2Fplaya2.jpg?alt=media&token=7a170522-76e3-4a9d-af0c-c88af0d62d68', alt: 'Playa Tour Bijao' },
  { src: 'https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/tour%2Fplaya3.jpg?alt=media&token=088d2ea6-3b62-4ddd-b171-d3abf878dea7', alt: 'Playa Tour Decameron' },
];

const emberaImages = [
  { src: 'https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/tour%2Fembera.jpeg?alt=media&token=0924aae3-de64-4e4d-9e45-7a9111364300', alt: 'Chagres River' },
  { src: 'https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/tour%2Fembera1.jpg?alt=media&token=fa8766fc-422e-42ab-8180-b0f8fd6ab3ac', alt: 'Embera Cultural Tour' },
  { src: 'https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/tour%2Fembera2.jpg?alt=media&token=2289fbf3-a1fb-4748-b85d-8bf98626d3e6', alt: 'Emberá community' }
];

/** Orden en que se muestran las tarjetas en la sección de tours. */
export const TOURS: Tour[] = [
  { key: 'sanblas', slug: 'san-blas', bookingName: 'Pasadía San Blas 2026', highlights: 5, images: sanBlasImages },
  { key: 'monkey', slug: 'monkey-tour', bookingName: 'Monkey Tour', highlights: 3, images: monkeyImages },
  { key: 'colon', slug: 'colon', bookingName: 'Colón Histórico Tour', highlights: 3, images: colonImages },
  { key: 'city', slug: 'city-tour', bookingName: 'City Tour Panamá', highlights: 3, images: cityImages },
  { key: 'portobelo', slug: 'portobelo', bookingName: 'Portobelo Adventure', highlights: 3, images: portobeloImages },
  { key: 'embera', slug: 'embera', bookingName: 'Emberá Cultural Tour', highlights: 5, images: emberaImages },
  { key: 'playas', slug: 'playas', bookingName: 'Beach Transfers', highlights: 3, images: playasImages, isTransfer: true },
];

/** Orden en que aparecen los tours en el selector del formulario de reservas. */
const BOOKING_ORDER = ['san-blas', 'monkey-tour', 'city-tour', 'playas', 'colon', 'portobelo', 'embera'];

export const BOOKING_TOURS: Tour[] = BOOKING_ORDER.map(slug => TOURS.find(t => t.slug === slug)!);

export const findTourBySlug = (slug: string) => TOURS.find(t => t.slug === slug);
