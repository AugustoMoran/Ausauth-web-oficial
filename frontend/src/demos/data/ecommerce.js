export const categories = [
  { id: 'electronics', name: 'Electrónica', icon: '📱', count: 24 },
  { id: 'fashion', name: 'Moda', icon: '👗', count: 36 },
  { id: 'home', name: 'Hogar', icon: '🏠', count: 18 },
  { id: 'sports', name: 'Deportes', icon: '⚽', count: 15 },
  { id: 'beauty', name: 'Belleza', icon: '💄', count: 22 },
  { id: 'tech', name: 'Tecnología', icon: '💻', count: 30 },
];

export const products = [
  {
    id: 1, name: 'Auriculares Pro X', price: 45999, originalPrice: 59999, category: 'electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop',
    rating: 4.8, reviews: 234, badge: 'Más vendido', stock: 45,
    description: 'Auriculares premium con cancelación de ruido activa, 40h de batería y sonido Hi-Fi.',
    features: ['Cancelación de ruido ANC', '40h de batería', 'Bluetooth 5.3', 'Estuche incluido'],
  },
  {
    id: 2, name: 'Smartwatch Elite', price: 89999, originalPrice: 109999, category: 'electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop',
    rating: 4.9, reviews: 189, badge: 'Nuevo', stock: 28,
    description: 'Reloj inteligente con GPS, monitor de salud y pantalla AMOLED de 1.4".',
    features: ['GPS integrado', 'Monitor de salud 24/7', 'Pantalla AMOLED', 'Resistente al agua'],
  },
  {
    id: 3, name: 'Zapatillas Runner Pro', price: 34999, category: 'sports',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop',
    rating: 4.7, reviews: 312, stock: 60,
    description: 'Zapatillas de running con tecnología de amortiguación avanzada.',
    features: ['Amortiguación React', 'Malla transpirable', 'Suela antideslizante'],
  },
  {
    id: 4, name: 'Camisa Premium Cotton', price: 18999, category: 'fashion',
    image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&h=600&fit=crop',
    rating: 4.6, reviews: 98, stock: 35,
    description: 'Camisa de algodón egipcio 100%, corte slim fit.',
    features: ['Algodón egipcio', 'Corte slim fit', 'No plancha'],
  },
  {
    id: 5, name: 'Lámpara LED Smart', price: 12999, category: 'home',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&h=600&fit=crop',
    rating: 4.5, reviews: 156, badge: '-20%', stock: 42,
    description: 'Lámpara inteligente con 16 millones de colores y control por app.',
    features: ['16M colores', 'Control por app', 'Compatible Alexa'],
  },
  {
    id: 6, name: 'Set Skincare Luxury', price: 24999, category: 'beauty',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&h=600&fit=crop',
    rating: 4.9, reviews: 267, badge: 'Top rated', stock: 20,
    description: 'Set completo de skincare con serum, crema y limpiador facial.',
    features: ['Serum vitamina C', 'Crema hidratante', 'Limpiador suave'],
  },
  {
    id: 7, name: 'Laptop Stand Pro', price: 15999, category: 'tech',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=600&fit=crop',
    rating: 4.4, reviews: 89, stock: 55,
    description: 'Soporte ergonómico de aluminio para laptop hasta 17".',
    features: ['Aluminio premium', 'Ajustable', 'Hasta 17"'],
  },
  {
    id: 8, name: 'Bolso Urban Classic', price: 27999, category: 'fashion',
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=600&fit=crop',
    rating: 4.7, reviews: 145, stock: 18,
    description: 'Bolso urbano de cuero sintético premium con múltiples compartimentos.',
    features: ['Cuero sintético', 'Anti-robo', 'USB integrado'],
  },
];

export const testimonials = [
  { name: 'María González', role: 'Cliente frecuente', rating: 5, text: 'Excelente calidad y envío super rápido. Los auriculares son increíbles.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
  { name: 'Carlos Ruiz', role: 'Cliente verificado', rating: 5, text: 'La mejor tienda online que he usado. Atención al cliente de primera.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
  { name: 'Ana Martínez', role: 'Cliente frecuente', rating: 4, text: 'Productos de calidad y precios competitivos. Recomiendo totalmente.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
];

export const orders = [
  { id: 'ORD-001', customer: 'Juan Pérez', total: 45999, status: 'Entregado', date: '2026-01-28', items: 2 },
  { id: 'ORD-002', customer: 'Laura Sánchez', total: 89999, status: 'En camino', date: '2026-01-30', items: 1 },
  { id: 'ORD-003', customer: 'Pedro López', total: 34999, status: 'Procesando', date: '2026-02-01', items: 3 },
  { id: 'ORD-004', customer: 'Sofía García', total: 62998, status: 'Entregado', date: '2026-01-25', items: 2 },
  { id: 'ORD-005', customer: 'Miguel Torres', total: 12999, status: 'Cancelado', date: '2026-01-22', items: 1 },
];
