// Contenido de la página de Términos y Condiciones (/terms).
// IMPORTANTE: es un texto base general. Revísenlo con el negocio (y de ser posible
// con un abogado) y ajusten plazos, políticas de pago y cancelación reales.

import type { Language } from '../i18n/translations';

export interface TermsSection {
  /** Ancla para enlazar directo a la sección (/terms#<id>) */
  id: string;
  title: string;
  paragraphs: string[];
}

export const TERMS_LAST_UPDATED: Record<Language, string> = {
  es: '28 de noviembre de 2026',
  en: 'November 28, 2026',
};

export const TERMS_CONTENT: Record<Language, TermsSection[]> = {
  es: [
    {
      id: 'servicios',
      title: '1. Servicios',
      paragraphs: [
        'JM Transport Group ofrece servicios de transporte privado, traslados al aeropuerto, transporte ejecutivo y corporativo, tours y traslados a playas dentro de la República de Panamá.',
        'Al solicitar o contratar cualquiera de nuestros servicios, el cliente acepta estos Términos y Condiciones.',
      ],
    },
    {
      id: 'reservas',
      title: '2. Reservas y confirmación',
      paragraphs: [
        'Las solicitudes enviadas desde este sitio web se canalizan a través de WhatsApp. Una solicitud no constituye una reserva confirmada hasta que nuestro equipo la confirme por escrito, indicando fecha, hora, vehículo y tarifa.',
        'El cliente es responsable de proporcionar información correcta y completa (nombre, teléfono, número y hora de vuelo, punto de recogida y número de pasajeros).',
      ],
    },
    {
      id: 'tarifas',
      title: '3. Tarifas y pagos',
      paragraphs: [
        'Los precios publicados en el sitio son referenciales y pueden variar según la temporada, la cantidad de pasajeros, el vehículo asignado, la ruta y los requerimientos específicos del servicio.',
        'La tarifa final, la forma de pago y, en su caso, el anticipo requerido se informan al momento de la confirmación.',
      ],
    },
    {
      id: 'cancelaciones',
      title: '4. Cambios y cancelaciones',
      paragraphs: [
        'Las solicitudes de cambio o cancelación deben comunicarse con la mayor anticipación posible por los canales oficiales de contacto.',
        'Las condiciones de reembolso, cargos por cancelación tardía o no presentación se indican en la confirmación de cada servicio.',
      ],
    },
    {
      id: 'puntualidad',
      title: '5. Puntualidad y tiempos de espera',
      paragraphs: [
        'En traslados al aeropuerto realizamos seguimiento del vuelo para ajustar la hora de recogida ante retrasos.',
        'Tiempos de espera adicionales a los acordados, o cambios de ruta solicitados durante el servicio, pueden generar cargos adicionales.',
      ],
    },
    {
      id: 'vehiculos',
      title: '6. Vehículos',
      paragraphs: [
        'Las imágenes de la flota son referenciales. El vehículo asignado puede variar según disponibilidad, la categoría reservada y los requerimientos del servicio, manteniendo siempre una categoría equivalente o superior.',
        'Por seguridad, no se permite exceder la capacidad de pasajeros ni de equipaje del vehículo asignado.',
      ],
    },
    {
      id: 'conducta',
      title: '7. Conducta y seguridad',
      paragraphs: [
        'Está prohibido fumar dentro de los vehículos, así como transportar sustancias ilícitas u objetos peligrosos. El conductor puede negarse a prestar el servicio ante conductas que pongan en riesgo la seguridad.',
        'Los daños ocasionados al vehículo por el cliente o sus acompañantes podrán ser cobrados.',
      ],
    },
    {
      id: 'tours',
      title: '8. Tours y servicios de terceros',
      paragraphs: [
        'Algunos tours incluyen servicios de terceros (lanchas, entradas, guías locales o alimentación). Estos están sujetos a las condiciones de cada proveedor, al clima y a las disposiciones de las autoridades.',
        'Por razones de seguridad o fuerza mayor, los itinerarios pueden modificarse o reprogramarse.',
      ],
    },
    {
      id: 'imagen',
      title: '9. Uso de imagen',
      paragraphs: [
        'Solo utilizamos fotos o videos tomados durante el servicio cuando el cliente lo autoriza expresamente en el formulario de reserva, ya sea con su nombre o de forma anónima.',
      ],
    },
    {
      id: 'responsabilidad',
      title: '10. Responsabilidad',
      paragraphs: [
        'JM Transport Group no se hace responsable por objetos personales olvidados en los vehículos, ni por retrasos causados por tráfico, clima, cierres de vías u otras situaciones fuera de nuestro control.',
      ],
    },
    {
      id: 'privacy',
      title: '11. Privacidad de los datos',
      paragraphs: [
        'Los datos que el cliente comparte (nombre, correo, teléfono y detalles del viaje) se utilizan únicamente para coordinar y prestar el servicio solicitado. No vendemos ni compartimos esta información con terceros, salvo cuando sea necesario para prestar el servicio (por ejemplo, proveedores de un tour) o por requerimiento legal.',
        'El cliente puede solicitar la corrección o eliminación de sus datos escribiéndonos por nuestros canales oficiales.',
      ],
    },
    {
      id: 'cambios',
      title: '12. Cambios a estos términos',
      paragraphs: [
        'Podemos actualizar estos Términos y Condiciones en cualquier momento. La versión vigente es la publicada en esta página.',
      ],
    },
  ],
  en: [
    {
      id: 'servicios',
      title: '1. Services',
      paragraphs: [
        'JM Transport Group provides private transportation, airport transfers, executive and corporate transportation, tours and beach transfers within the Republic of Panama.',
        'By requesting or booking any of our services, the client accepts these Terms and Conditions.',
      ],
    },
    {
      id: 'reservas',
      title: '2. Bookings and confirmation',
      paragraphs: [
        'Requests sent from this website are handled through WhatsApp. A request is not a confirmed booking until our team confirms it in writing, stating date, time, vehicle and rate.',
        'The client is responsible for providing accurate and complete information (name, phone, flight number and time, pickup location and number of passengers).',
      ],
    },
    {
      id: 'tarifas',
      title: '3. Rates and payments',
      paragraphs: [
        'Prices shown on the website are for reference only and may vary depending on season, number of passengers, assigned vehicle, route and specific service requirements.',
        'The final rate, payment method and any required deposit are communicated at the time of confirmation.',
      ],
    },
    {
      id: 'cancelaciones',
      title: '4. Changes and cancellations',
      paragraphs: [
        'Change or cancellation requests must be sent as early as possible through our official contact channels.',
        'Refund terms and late-cancellation or no-show fees are stated in the confirmation of each service.',
      ],
    },
    {
      id: 'puntualidad',
      title: '5. Punctuality and waiting time',
      paragraphs: [
        'For airport transfers we track your flight to adjust the pickup time in case of delays.',
        'Waiting time beyond what was agreed, or route changes requested during the service, may incur additional charges.',
      ],
    },
    {
      id: 'vehiculos',
      title: '6. Vehicles',
      paragraphs: [
        'Fleet images are for reference only. The assigned vehicle may vary depending on availability, the booked category and service requirements, always keeping an equivalent or higher category.',
        'For safety reasons, the passenger and luggage capacity of the assigned vehicle may not be exceeded.',
      ],
    },
    {
      id: 'conducta',
      title: '7. Conduct and safety',
      paragraphs: [
        'Smoking inside the vehicles is not allowed, nor is carrying illegal substances or dangerous items. The driver may refuse service in the event of behavior that compromises safety.',
        'Damage caused to the vehicle by the client or their companions may be charged.',
      ],
    },
    {
      id: 'tours',
      title: '8. Tours and third-party services',
      paragraphs: [
        'Some tours include third-party services (boats, entrance fees, local guides or meals). These are subject to each provider’s terms, weather conditions and local authority regulations.',
        'For safety reasons or force majeure, itineraries may be modified or rescheduled.',
      ],
    },
    {
      id: 'imagen',
      title: '9. Use of images',
      paragraphs: [
        'We only use photos or videos taken during the service when the client explicitly authorizes it in the booking form, either with their name or anonymously.',
      ],
    },
    {
      id: 'responsabilidad',
      title: '10. Liability',
      paragraphs: [
        'JM Transport Group is not responsible for personal belongings left in the vehicles, or for delays caused by traffic, weather, road closures or other situations beyond our control.',
      ],
    },
    {
      id: 'privacy',
      title: '11. Data privacy',
      paragraphs: [
        'The data the client shares (name, email, phone and trip details) is used only to coordinate and provide the requested service. We do not sell or share this information with third parties, except when needed to provide the service (for example, tour providers) or when required by law.',
        'Clients may request correction or deletion of their data by contacting us through our official channels.',
      ],
    },
    {
      id: 'cambios',
      title: '12. Changes to these terms',
      paragraphs: [
        'We may update these Terms and Conditions at any time. The current version is the one published on this page.',
      ],
    },
  ],
};
