import config from '../../config/app';

export const DEMO_THEMES = {
  ecommerce: {
    id: 'ecommerce',
    name: 'Tienda Online',
    tagline: 'E-commerce Profesional',
    description: 'Tienda online completa con carrito, checkout y panel administrativo.',
    rubro: 'e-commerce',
    whatsappMessage:
      'Hola AusAuth! Estoy viendo la DEMO de Tienda Online en ausauth.com. Quisiera información para desarrollar un e-commerce similar para mi negocio.',
    colors: {
      primary: '#8B5CF6',
      primaryDark: '#6D28D9',
      secondary: '#EC4899',
      accent: '#F59E0B',
      bg: '#0A0A0F',
      bgCard: '#14141F',
      text: '#F9FAFB',
      textMuted: '#9CA3AF',
      border: 'rgba(255,255,255,0.08)',
    },
    font: 'Inter',
    logo: '🛍️',
    logoText: 'ShopPro',
    coverImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=700&fit=crop&q=85',
    heroImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=1080&fit=crop&q=85',
  },
  restaurant: {
    id: 'restaurant',
    name: 'Restaurante',
    tagline: 'Experiencia Gastronómica Premium',
    description: 'Web elegante con menú digital, reservas y pedidos por WhatsApp.',
    rubro: 'restaurante',
    whatsappMessage:
      'Hola AusAuth! Estoy viendo la DEMO de Restaurante en ausauth.com. Quisiera información para un sitio con menú digital y reservas online.',
    colors: {
      primary: '#D97706',
      primaryDark: '#B45309',
      secondary: '#92400E',
      accent: '#FCD34D',
      bg: '#0C0A09',
      bgCard: '#1C1917',
      text: '#FAFAF9',
      textMuted: '#A8A29E',
      border: 'rgba(255,255,255,0.08)',
    },
    font: 'Inter',
    logo: '🍽️',
    logoText: 'La Terraza',
    coverImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=700&fit=crop&q=85',
    heroImage: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&h=1080&fit=crop&q=85',
  },
  realestate: {
    id: 'realestate',
    name: 'Inmobiliaria',
    tagline: 'Propiedades de Confianza',
    description: 'Portal inmobiliario con buscador avanzado, fichas y simulador de crédito.',
    rubro: 'inmobiliaria',
    whatsappMessage:
      'Hola AusAuth! Estoy viendo la DEMO de Inmobiliaria en ausauth.com. Quisiera información para un portal de propiedades similar.',
    colors: {
      primary: '#0EA5E9',
      primaryDark: '#0284C7',
      secondary: '#6366F1',
      accent: '#38BDF8',
      bg: '#0A0F1A',
      bgCard: '#111827',
      text: '#F8FAFC',
      textMuted: '#94A3B8',
      border: 'rgba(255,255,255,0.08)',
    },
    font: 'Inter',
    logo: '🏠',
    logoText: 'PropiedadPlus',
    coverImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=700&fit=crop&q=85',
    heroImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920&h=1080&fit=crop&q=85',
  },
  salon: {
    id: 'salon',
    name: 'Centro de Estética',
    tagline: 'Belleza & Estilo',
    description: 'Web elegante con reserva de turnos, servicios, galería y gift cards.',
    rubro: 'peluquería / estética',
    whatsappMessage:
      'Hola AusAuth! Estoy viendo la DEMO de Centro de Estética en ausauth.com. Quisiera información para un sitio con reservas de turnos y servicios.',
    colors: {
      primary: '#EC4899',
      primaryDark: '#DB2777',
      secondary: '#A855F7',
      accent: '#F472B6',
      bg: '#0F0A0E',
      bgCard: '#1A1218',
      text: '#FDF2F8',
      textMuted: '#9CA3AF',
      border: 'rgba(255,255,255,0.08)',
    },
    font: 'Inter',
    logo: '💇',
    logoText: 'Bella Studio',
    coverImage: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200&h=700&fit=crop&q=85',
    heroImage: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920&h=1080&fit=crop&q=85',
  },
  gym: {
    id: 'gym',
    name: 'Gimnasio',
    tagline: 'Transforma Tu Vida',
    description: 'Web deportiva con planes, clases, calculadora IMC y tienda de suplementos.',
    rubro: 'gimnasio',
    whatsappMessage:
      'Hola AusAuth! Estoy viendo la DEMO de Gimnasio en ausauth.com. Quisiera información para un sitio con planes, clases y captación de miembros.',
    colors: {
      primary: '#EF4444',
      primaryDark: '#DC2626',
      secondary: '#F97316',
      accent: '#FBBF24',
      bg: '#0A0A0A',
      bgCard: '#171717',
      text: '#FAFAFA',
      textMuted: '#A3A3A3',
      border: 'rgba(255,255,255,0.08)',
    },
    font: 'Inter',
    logo: '💪',
    logoText: 'PowerFit',
    coverImage: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1200&h=700&fit=crop&q=85',
    heroImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&h=1080&fit=crop&q=85',
  },
};

export const ALL_DEMOS = Object.values(DEMO_THEMES);

export const getWhatsAppLink = (theme, reference) => {
  const message = reference
    ? `${theme.whatsappMessage} Referencia en la demo: ${reference}.`
    : theme.whatsappMessage;
  return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;
};
