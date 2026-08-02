export const menuCategories = [
  { id: 'entradas', name: 'Entradas', icon: '🥗' },
  { id: 'principales', name: 'Principales', icon: '🍖' },
  { id: 'pastas', name: 'Pastas', icon: '🍝' },
  { id: 'postres', name: 'Postres', icon: '🍰' },
  { id: 'bebidas', name: 'Bebidas', icon: '🍷' },
  { id: 'especiales', name: 'Especiales', icon: '⭐' },
];

export const menuItems = [
  { id: 1, name: 'Carpaccio de Res', category: 'entradas', price: 18900, image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&h=600&fit=crop', description: 'Finas láminas de res con rúcula, parmesano y reducción de balsámico.', popular: true },
  { id: 2, name: 'Burrata con Tomates', category: 'entradas', price: 16500, image: 'https://images.unsplash.com/photo-1608897012298-45ec2661135c?w=600&h=600&fit=crop', description: 'Burrata fresca con tomates cherry confitados y pesto de albahaca.' },
  { id: 3, name: 'Bife de Chorizo', category: 'principales', price: 32500, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&h=600&fit=crop', description: 'Corte premium 400g con papas rosti y vegetales grillados.', popular: true },
  { id: 4, name: 'Salmón a la Plancha', category: 'principales', price: 28900, image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&h=600&fit=crop', description: 'Salmón fresco con salsa de limón y puré de coliflor.' },
  { id: 5, name: 'Risotto de Hongos', category: 'pastas', price: 21500, image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&h=600&fit=crop', description: 'Arroz cremoso con hongos porcini y trufa.' },
  { id: 6, name: 'Tiramisú Clásico', category: 'postres', price: 9800, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&h=600&fit=crop', description: 'Receta tradicional italiana con café y mascarpone.' },
  { id: 7, name: 'Vino Malbec Reserva', category: 'bebidas', price: 12000, image: 'https://images.unsplash.com/photo-1510812431400-574010103dcb?w=600&h=600&fit=crop', description: 'Malbec de Mendoza, cosecha 2022.' },
  { id: 8, name: 'Menú Degustación', category: 'especiales', price: 45000, image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=600&fit=crop', description: '5 tiempos diseñados por nuestro chef. Experiencia completa.', popular: true },
];

export const events = [
  { title: 'Noche de Vinos', date: '15 Feb 2026', description: 'Degustación de 6 vinos premium con maridaje.', image: 'https://images.unsplash.com/photo-1510812431400-574010103dcb?w=600&h=400&fit=crop' },
  { title: 'Chef en Vivo', date: '22 Feb 2026', description: 'Show cooking con nuestro chef ejecutivo.', image: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=600&h=400&fit=crop' },
  { title: 'Jazz & Dinner', date: '28 Feb 2026', description: 'Cena con música jazz en vivo.', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop' },
];

export const testimonials = [
  { name: 'Elena Vidal', role: 'Food Blogger', rating: 5, text: 'Una experiencia gastronómica inolvidable. El bife de chorizo es sublime.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
  { name: 'Roberto Fernández', role: 'Cliente frecuente', rating: 5, text: 'El mejor restaurante de la zona. Ambiente perfecto para ocasiones especiales.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
  { name: 'Carmen López', role: 'Crítica gastronómica', rating: 5, text: 'Cocina de autor con raíces locales. Cada plato es una obra de arte.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
];

export const faqs = [
  { question: '¿Aceptan reservas online?', answer: 'Sí, puedes reservar directamente desde nuestra web o por WhatsApp.' },
  { question: '¿Tienen estacionamiento?', answer: 'Sí, contamos con estacionamiento gratuito para nuestros clientes.' },
  { question: '¿Hacen delivery?', answer: 'Ofrecemos delivery en la zona. También puedes pedir por WhatsApp.' },
  { question: '¿Tienen menú para niños?', answer: 'Sí, tenemos un menú infantil con opciones saludables y deliciosas.' },
];

export const gallery = [
  { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=600&fit=crop', alt: 'Interior' },
  { src: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=600&h=600&fit=crop', alt: 'Cocina' },
  { src: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&h=600&fit=crop', alt: 'Plato' },
  { src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=600&fit=crop', alt: 'Bar' },
  { src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=600&fit=crop', alt: 'Terraza' },
  { src: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&h=600&fit=crop', alt: 'Salmón' },
];
