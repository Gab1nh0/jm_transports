// Catálogo de la flota. Lo usan la sección de flota (Home) y el formulario de reservas.

export interface Vehicle {
  name: string;
  /** Identificador usado en /booking?tour=<slug> */
  slug: string;
  /** Categoría mostrada en el selector de vehículos del formulario de reservas */
  category: string;
  type: 'suv' | 'coaster' | 'vip';
  passengers: string;
  isVip: boolean;
  image: string;
  scaleGroup: 'bus' | 'van' | 'large-suv' | 'compact';
}

export const FLEET_DATA: Vehicle[] = [
  { name: "Chevrolet Suburban", slug: "chevrolet-suburban", category: "VIP SUV", type: "vip", passengers: "6-7", isVip: true, image: "https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/fleet%2Fsuburban.avif?alt=media&token=1a6b24d2-f7b6-4a89-86d0-66574c68e71b", scaleGroup: 'large-suv' },
  { name: "Mercedes-Benz Sprinter", slug: "mercedes-benz-sprinter", category: "Luxury Van", type: "vip", passengers: "14-15", isVip: true, image:"https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/fleet%2Fsprinter.png?alt=media&token=f913b809-9f27-44ee-a7f3-ba88eb8faa16", scaleGroup: 'van' },
  { name: "Toyota Prado", slug: "toyota-prado", category: "VIP SUV", type: "vip", passengers: "4-5", isVip: true, image: "https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/fleet%2Fprado.png?alt=media&token=f459288e-f960-4f05-a06b-f3f81f2a0423", scaleGroup: 'large-suv' },
  { name: "Kia Carnival", slug: "kia-carnival", category: "SUV", type: "vip", passengers: "7-8", isVip: true, image: "https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/fleet%2FCarnival.png?alt=media&token=394cf5b0-844c-4c1b-b3c5-55bbfcab129e", scaleGroup: 'large-suv' },
  { name: "Geely Okavango", slug: "geely-okavango", category: "SUV", type: "suv", passengers: "6", isVip: false, image: "https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/fleet%2Fokavango.png?alt=media&token=b2492ee7-8339-435a-a0bc-65d245b51fc2", scaleGroup: 'compact' },
  { name: "Chery Tiggo 8 Pro", slug: "chery-tiggo-8-pro", category: "SUV", type: "suv", passengers: "6", isVip: false, image: "https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/fleet%2Ftiggo.png?alt=media&token=509a04d8-f27f-422c-a1f8-af526b347d54", scaleGroup: 'compact' },
  { name: "Kia Carens", slug: "kia-carens", category: "SUV", type: "suv", passengers: "6", isVip: false, image: "https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/fleet%2Fcarens.png?alt=media&token=a08e24d4-caa6-49ab-a9b3-c796723bd74e", scaleGroup: 'compact' },
  { name: "Suzuki XL7", slug: "suzuki-xl7", category: "SUV", type: "suv", passengers: "6", isVip: false, image: "https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/fleet%2Fxl7.png?alt=media&token=1151f2ec-1dd8-4d4e-827f-64c5f1d18f5e", scaleGroup: 'compact' },
  { name: "Toyota Hiace", slug: "toyota-hiace", category: "Group Van", type: "coaster", passengers: "14-15", isVip: false, image: "https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/fleet%2Fhiace.png?alt=media&token=2a6c61b3-32f5-4c69-8e60-70625311a903", scaleGroup: 'van' },
  { name: "Toyota Coaster", slug: "toyota-coaster", category: "Group Bus", type: "coaster", passengers: "22-26", isVip: false, image: "https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/fleet%2Fcoaster.png?alt=media&token=c8e55f54-c888-4235-97e4-a4617f9fd1bc", scaleGroup: 'bus' },
  { name: "Hyundai Universe", slug: "hyundai-universe", category: "Premium Bus", type: "coaster", passengers: "45-49", isVip: false, image: "https://firebasestorage.googleapis.com/v0/b/jmtransport-df658.firebasestorage.app/o/fleet%2Funiverse.png?alt=media&token=92555ba5-3fb1-4f8d-9372-bc73ed894e36", scaleGroup: 'bus' },
];

/** Orden en que aparecen los vehículos en el selector del formulario de reservas. */
const BOOKING_ORDER = [
  'chevrolet-suburban', 'mercedes-benz-sprinter', 'toyota-prado', 'kia-carens', 'kia-carnival',
  'geely-okavango', 'chery-tiggo-8-pro', 'suzuki-xl7', 'toyota-coaster', 'toyota-hiace', 'hyundai-universe',
];

export const BOOKING_VEHICLES: Vehicle[] = BOOKING_ORDER.map(
  slug => FLEET_DATA.find(v => v.slug === slug)!,
);

export const findVehicleBySlug = (slug: string) => FLEET_DATA.find(v => v.slug === slug);
