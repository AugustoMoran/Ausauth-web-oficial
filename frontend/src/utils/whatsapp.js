import config from '../config/app';

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hola, llegué a través de la web de AUSAUTH y quisiera consultar por un desarrollo digital.';

export function whatsappLink(message = DEFAULT_WHATSAPP_MESSAGE) {
  const number = String(config.whatsappNumber || '5491168393582').replace(/\D/g, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function serviceWhatsappMessage(serviceName) {
  return `Hola, llegué a través de la web de AUSAUTH y quisiera consultar por ${serviceName}.`;
}

export function demoWhatsappMessage(demoName) {
  return `Hola, vi la demostración de ${demoName} en la web de AUSAUTH y quisiera solicitar un desarrollo similar para mi negocio.`;
}
