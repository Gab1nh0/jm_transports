// Datos de contacto y redes sociales centralizados.
// Cambiar aquí actualiza todo el sitio (hero, servicios, reservas, about, footer).

/** Número de WhatsApp en formato internacional, sin "+" ni espacios. */
export const COMPANY_WHATSAPP = '50762166675';
export const COMPANY_WHATSAPP_DISPLAY = '+507 6216-6675';
export const COMPANY_LANDLINE = '+5073104785';
export const COMPANY_EMAIL = 'jmtransport.pa@gmail.com';

export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/jmtransportgroup/',
  facebook: 'https://www.facebook.com/people/JM-Transport-Group/100063480096743/',
  tiktok: 'https://www.tiktok.com/@jmtransportpanama',
  linkedin: 'https://www.linkedin.com/company/jm-transport-panama/',
} as const;

/** Construye un enlace wa.me con un mensaje opcional ya codificado. */
export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${COMPANY_WHATSAPP}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Abre WhatsApp en una pestaña nueva con el mensaje indicado. */
export function openWhatsApp(message?: string): void {
  window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer');
}
