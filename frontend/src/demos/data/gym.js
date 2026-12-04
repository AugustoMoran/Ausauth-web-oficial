export const plans = [
  { name: 'Básico', price: 25000, period: 'mes', features: ['Acceso al gym', 'Horario limitado', '1 clase grupal/semana'], popular: false, color: '#6B7280' },
  { name: 'Premium', price: 38000, period: 'mes', features: ['Acceso ilimitado', 'Todas las clases', 'Nutricionista 1x/mes', 'Estacionamiento'], popular: true, color: '#EF4444' },
  { name: 'Elite', price: 55000, period: 'mes', features: ['Todo Premium', 'Entrenador personal 2x/semana', 'Spa & Recovery', 'Invitado ilimitado'], popular: false, color: '#F97316' },
];

export const classes = [
  { name: 'CrossFit', instructor: 'Marcos Vega', time: '07:00', duration: '60 min', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop', intensity: 'Alta' },
  { name: 'Yoga Flow', instructor: 'Ana Belén', time: '09:00', duration: '45 min', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop', intensity: 'Baja' },
  { name: 'Spinning', instructor: 'Carlos Ruiz', time: '18:00', duration: '45 min', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=400&fit=crop', intensity: 'Alta' },
  { name: 'Boxing', instructor: 'Diego Morales', time: '19:00', duration: '60 min', image: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?w=600&h=400&fit=crop', intensity: 'Alta' },
  { name: 'Pilates', instructor: 'Laura Sánchez', time: '10:00', duration: '50 min', image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&h=400&fit=crop', intensity: 'Media' },
  { name: 'HIIT', instructor: 'Marcos Vega', time: '20:00', duration: '30 min', image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=400&fit=crop', intensity: 'Alta' },
];

export const trainers = [
  { name: 'Marcos Vega', role: 'Head Coach', specialty: 'CrossFit & HIIT', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop', certs: ['CrossFit L2', 'NSCA-CPT'] },
  { name: 'Ana Belén', role: 'Yoga Instructor', specialty: 'Yoga & Pilates', image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=300&h=300&fit=crop', certs: ['RYT-500', 'Pilates Mat'] },
  { name: 'Carlos Ruiz', role: 'Spinning Coach', specialty: 'Ciclismo & Cardio', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop', certs: ['Spinning Certified'] },
  { name: 'Diego Morales', role: 'Boxing Coach', specialty: 'Boxeo & MMA', image: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=300&h=300&fit=crop', certs: ['Boxing Coach L3'] },
];

export const supplements = [
  { name: 'Proteína Whey 1kg', price: 18500, image: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=400&h=400&fit=crop', category: 'Proteínas' },
  { name: 'Creatina Monohidrato', price: 8900, image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400&h=400&fit=crop', category: 'Performance' },
  { name: 'BCAA 300g', price: 7200, image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=400&fit=crop', category: 'Recovery' },
  { name: 'Pre-Workout', price: 9500, image: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=400&h=400&fit=crop', category: 'Energía' },
];

export const routines = [
  { title: 'Principiante Full Body', level: 'Principiante', duration: '45 min', exercises: 8, image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop' },
  { title: 'Hipertrofia Avanzada', level: 'Avanzado', duration: '75 min', exercises: 12, image: 'https://images.unsplash.com/photo-1581009137042-c552e485697a?w=600&h=400&fit=crop' },
  { title: 'Cardio Explosivo', level: 'Intermedio', duration: '30 min', exercises: 6, image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=400&fit=crop' },
];

export const blogPosts = [
  { title: '5 errores comunes en el gym', date: '1 Feb 2026', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop' },
  { title: 'Guía de suplementación 2026', date: '20 Jan 2026', image: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=600&h=400&fit=crop' },
];

export const testimonials = [
  { name: 'Jorge M.', role: 'Membro Elite', rating: 5, text: 'En 6 meses transformé mi físico. Los entrenadores son increíbles.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
  { name: 'Lucía P.', role: 'Membro Premium', rating: 5, text: 'El mejor gym de la zona. Instalaciones de primer nivel.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
];

export const schedule = {
  'Lunes': ['CrossFit 07:00', 'Yoga 09:00', 'Spinning 18:00', 'Boxing 19:00', 'HIIT 20:00'],
  'Martes': ['Pilates 10:00', 'CrossFit 18:00', 'Yoga 19:00'],
  'Miércoles': ['CrossFit 07:00', 'Spinning 18:00', 'Boxing 19:00', 'HIIT 20:00'],
  'Jueves': ['Yoga 09:00', 'Pilates 10:00', 'CrossFit 18:00'],
  'Viernes': ['CrossFit 07:00', 'Spinning 18:00', 'Boxing 19:00'],
  'Sábado': ['Yoga 10:00', 'CrossFit 11:00'],
  'Domingo': ['Yoga 10:00'],
};

export const gallery = [
  { src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=600&fit=crop' },
  { src: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&h=600&fit=crop' },
  { src: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=600&fit=crop' },
  { src: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&h=600&fit=crop' },
];
