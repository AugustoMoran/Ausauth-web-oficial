export const properties = [
  {
    id: 1, title: 'Departamento Premium en Palermo', type: 'venta', price: 285000, currency: 'USD',
    location: 'Palermo, CABA', beds: 3, baths: 2, area: 120, parking: 1,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop',
    featured: true, description: 'Departamento de lujo con vista panorámica, amenities completos y seguridad 24hs.',
    amenities: ['Pileta', 'Gym', 'Seguridad 24hs', 'Cochera', 'SUM'],
  },
  {
    id: 2, title: 'Casa Moderna en San Isidro', type: 'venta', price: 450000, currency: 'USD',
    location: 'San Isidro, GBA', beds: 4, baths: 3, area: 280, parking: 2,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
    featured: true, description: 'Casa de diseño con jardín, pileta y quincho. Barrio residencial exclusivo.',
    amenities: ['Pileta', 'Jardín', 'Quincho', 'Cochera doble', 'Seguridad'],
  },
  {
    id: 3, title: 'Loft Industrial en Puerto Madero', type: 'alquiler', price: 3500, currency: 'USD',
    location: 'Puerto Madero, CABA', beds: 1, baths: 1, area: 65, parking: 0,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop',
    description: 'Loft de diseño industrial con techos altos y vista al río.',
    amenities: ['Vista al río', 'Diseño industrial', 'Amenities'],
  },
  {
    id: 4, title: 'Oficina Corporativa en Microcentro', type: 'alquiler', price: 2800, currency: 'USD',
    location: 'Microcentro, CABA', beds: 0, baths: 2, area: 150, parking: 3,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
    description: 'Oficina premium con recepción, sala de reuniones y ubicación estratégica.',
    amenities: ['Recepción', 'Sala reuniones', 'Cocheras', 'Seguridad'],
  },
  {
    id: 5, title: 'PH con Terraza en Belgrano', type: 'venta', price: 195000, currency: 'USD',
    location: 'Belgrano, CABA', beds: 2, baths: 1, area: 85, parking: 0,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
    description: 'PH luminoso con terraza privada de 40m². Ideal para parejas.',
    amenities: ['Terraza', 'Luminoso', 'Cerca del subte'],
  },
  {
    id: 6, title: 'Terreno en Pilar', type: 'venta', price: 85000, currency: 'USD',
    location: 'Pilar, GBA', beds: 0, baths: 0, area: 800, parking: 0,
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop',
    description: 'Terreno en barrio cerrado con todos los servicios. Listo para construir.',
    amenities: ['Barrio cerrado', 'Servicios', 'Seguridad'],
  },
];

export const team = [
  { name: 'Martín Acosta', role: 'Director', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop', phone: '+54 11 4567-8900' },
  { name: 'Valentina Ruiz', role: 'Asesora Senior', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop', phone: '+54 11 4567-8901' },
  { name: 'Diego Morales', role: 'Asesor Comercial', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop', phone: '+54 11 4567-8902' },
];

export const blogPosts = [
  { title: 'Tendencias del mercado inmobiliario 2026', date: '1 Feb 2026', image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop', excerpt: 'Análisis del mercado y proyecciones para este año.' },
  { title: 'Cómo elegir tu primer departamento', date: '15 Jan 2026', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop', excerpt: 'Guía completa para compradores primerizos.' },
  { title: 'Barrios con mayor plusvalía en CABA', date: '28 Dec 2025', image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=400&fit=crop', excerpt: 'Las zonas que más crecieron en el último año.' },
];

export const testimonials = [
  { name: 'Patricia Gómez', role: 'Compradora', rating: 5, text: 'Excelente asesoramiento. Encontramos la casa perfecta en tiempo récord.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
  { name: 'Fernando Díaz', role: 'Inversor', rating: 5, text: 'Profesionales y transparentes. Mi inversión rindió más de lo esperado.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
];
