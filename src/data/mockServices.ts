import { Service } from '../types';

export const mockServices: Service[] = [
  // Hair Services
  {
    id: 1,
    businessId: 1,
    name: "Haircut & Style",
    category: "Hair",
    description: "Professional haircut with wash, cut, and styling",
    duration: 60,
    price: 75,
    commission: 45,
    isActive: true,
    bufferTime: 15
  },
  {
    id: 2,
    businessId: 1,
    name: "Hair Coloring - Full",
    category: "Hair",
    description: "Complete hair color treatment with toning",
    duration: 180,
    price: 200,
    commission: 50,
    isActive: true,
    bufferTime: 30
  },
  {
    id: 3,
    businessId: 1,
    name: "Highlights - Partial",
    category: "Hair",
    description: "Partial highlights for natural dimension",
    duration: 120,
    price: 150,
    commission: 48,
    isActive: true,
    bufferTime: 20
  },
  {
    id: 4,
    businessId: 1,
    name: "Balayage",
    category: "Hair",
    description: "Hand-painted highlights for a natural sun-kissed look",
    duration: 180,
    price: 250,
    commission: 50,
    isActive: true,
    bufferTime: 30
  },
  {
    id: 5,
    businessId: 1,
    name: "Men's Haircut",
    category: "Hair",
    description: "Professional men's haircut with styling",
    duration: 45,
    price: 45,
    commission: 40,
    isActive: true,
    bufferTime: 10
  },
  {
    id: 6,
    businessId: 1,
    name: "Beard Trim & Shape",
    category: "Hair",
    description: "Professional beard trimming and shaping",
    duration: 30,
    price: 30,
    commission: 40,
    isActive: true,
    bufferTime: 10
  },
  {
    id: 7,
    businessId: 1,
    name: "Color Correction",
    category: "Hair",
    description: "Fix unwanted tones and color mishaps",
    duration: 240,
    price: 350,
    commission: 55,
    isActive: true,
    bufferTime: 40
  },
  {
    id: 8,
    businessId: 1,
    name: "Hot Towel Shave",
    category: "Hair",
    description: "Traditional hot towel shave experience",
    duration: 45,
    price: 40,
    commission: 40,
    isActive: true,
    bufferTime: 10
  },
  {
    id: 9,
    businessId: 1,
    name: "Blow Dry & Style",
    category: "Hair",
    description: "Professional blow dry and styling",
    duration: 45,
    price: 50,
    commission: 40,
    isActive: true,
    bufferTime: 10
  },
  {
    id: 10,
    businessId: 1,
    name: "Keratin Treatment",
    category: "Hair",
    description: "Smoothing keratin treatment for frizz-free hair",
    duration: 180,
    price: 300,
    commission: 50,
    isActive: true,
    bufferTime: 30
  },
  
  // Nail Services
  {
    id: 11,
    businessId: 1,
    name: "Classic Manicure",
    category: "Nails",
    description: "Traditional manicure with polish",
    duration: 45,
    price: 35,
    commission: 40,
    isActive: true,
    bufferTime: 10
  },
  {
    id: 12,
    businessId: 1,
    name: "Classic Pedicure",
    category: "Nails",
    description: "Relaxing pedicure with polish",
    duration: 60,
    price: 50,
    commission: 40,
    isActive: true,
    bufferTime: 15
  },
  {
    id: 13,
    businessId: 1,
    name: "Gel Manicure",
    category: "Nails",
    description: "Long-lasting gel polish manicure",
    duration: 60,
    price: 55,
    commission: 42,
    isActive: true,
    bufferTime: 10
  },
  {
    id: 14,
    businessId: 1,
    name: "Gel Pedicure",
    category: "Nails",
    description: "Spa pedicure with gel polish",
    duration: 75,
    price: 70,
    commission: 42,
    isActive: true,
    bufferTime: 15
  },
  {
    id: 15,
    businessId: 1,
    name: "Nail Art",
    category: "Nails",
    description: "Custom nail art designs",
    duration: 30,
    price: 25,
    commission: 45,
    isActive: true,
    bufferTime: 5
  },
  {
    id: 16,
    businessId: 1,
    name: "Acrylic Full Set",
    category: "Nails",
    description: "Full set of acrylic nails",
    duration: 90,
    price: 80,
    commission: 45,
    isActive: true,
    bufferTime: 15
  },
  {
    id: 17,
    businessId: 1,
    name: "Acrylic Fill",
    category: "Nails",
    description: "Acrylic nail fill maintenance",
    duration: 60,
    price: 55,
    commission: 43,
    isActive: true,
    bufferTime: 10
  },
  {
    id: 18,
    businessId: 1,
    name: "Dip Powder Manicure",
    category: "Nails",
    description: "Long-lasting dip powder nails",
    duration: 75,
    price: 65,
    commission: 43,
    isActive: true,
    bufferTime: 10
  },
  {
    id: 19,
    businessId: 1,
    name: "Nail Extension",
    category: "Nails",
    description: "Gel or acrylic nail extensions",
    duration: 120,
    price: 95,
    commission: 45,
    isActive: true,
    bufferTime: 20
  },
  {
    id: 20,
    businessId: 1,
    name: "French Manicure",
    category: "Nails",
    description: "Classic French tip manicure",
    duration: 60,
    price: 45,
    commission: 40,
    isActive: true,
    bufferTime: 10
  },

  // Spa & Massage Services
  {
    id: 21,
    businessId: 1,
    name: "Swedish Massage - 60 min",
    category: "Spa",
    description: "Relaxing Swedish massage therapy",
    duration: 60,
    price: 90,
    commission: 45,
    isActive: true,
    bufferTime: 15
  },
  {
    id: 22,
    businessId: 1,
    name: "Deep Tissue Massage - 60 min",
    category: "Spa",
    description: "Therapeutic deep tissue massage",
    duration: 60,
    price: 100,
    commission: 45,
    isActive: true,
    bufferTime: 15
  },
  {
    id: 23,
    businessId: 1,
    name: "Hot Stone Massage - 90 min",
    category: "Spa",
    description: "Luxurious hot stone massage therapy",
    duration: 90,
    price: 140,
    commission: 48,
    isActive: true,
    bufferTime: 20
  },
  {
    id: 24,
    businessId: 1,
    name: "Classic Facial",
    category: "Facials",
    description: "Deep cleansing facial treatment",
    duration: 60,
    price: 85,
    commission: 42,
    isActive: true,
    bufferTime: 15
  },
  {
    id: 25,
    businessId: 1,
    name: "Anti-Aging Facial",
    category: "Facials",
    description: "Rejuvenating anti-aging treatment",
    duration: 75,
    price: 120,
    commission: 45,
    isActive: true,
    bufferTime: 15
  },
  {
    id: 26,
    businessId: 1,
    name: "Acne Treatment Facial",
    category: "Facials",
    description: "Specialized acne treatment",
    duration: 60,
    price: 95,
    commission: 43,
    isActive: true,
    bufferTime: 15
  },
  {
    id: 27,
    businessId: 1,
    name: "Hydrating Facial",
    category: "Facials",
    description: "Deep hydration facial treatment",
    duration: 60,
    price: 90,
    commission: 42,
    isActive: true,
    bufferTime: 15
  },
  {
    id: 28,
    businessId: 1,
    name: "Eyebrow Waxing",
    category: "Waxing",
    description: "Professional eyebrow shaping",
    duration: 15,
    price: 20,
    commission: 40,
    isActive: true,
    bufferTime: 5
  },
  {
    id: 29,
    businessId: 1,
    name: "Upper Lip Waxing",
    category: "Waxing",
    description: "Upper lip hair removal",
    duration: 10,
    price: 15,
    commission: 40,
    isActive: true,
    bufferTime: 5
  },
  {
    id: 30,
    businessId: 1,
    name: "Full Body Waxing",
    category: "Waxing",
    description: "Complete body waxing service",
    duration: 120,
    price: 200,
    commission: 45,
    isActive: true,
    bufferTime: 20
  },

  // Makeup Services
  {
    id: 31,
    businessId: 1,
    name: "Bridal Makeup",
    category: "Makeup",
    description: "Complete bridal makeup package",
    duration: 120,
    price: 250,
    commission: 50,
    isActive: true,
    bufferTime: 20
  },
  {
    id: 32,
    businessId: 1,
    name: "Party Makeup",
    category: "Makeup",
    description: "Glamorous party makeup",
    duration: 60,
    price: 100,
    commission: 48,
    isActive: true,
    bufferTime: 15
  },
  {
    id: 33,
    businessId: 1,
    name: "Special Event Makeup",
    category: "Makeup",
    description: "Professional makeup for special occasions",
    duration: 75,
    price: 120,
    commission: 48,
    isActive: true,
    bufferTime: 15
  },
  {
    id: 34,
    businessId: 1,
    name: "Natural/Day Makeup",
    category: "Makeup",
    description: "Natural everyday makeup look",
    duration: 45,
    price: 70,
    commission: 45,
    isActive: true,
    bufferTime: 10
  },
  {
    id: 35,
    businessId: 1,
    name: "Makeup Lesson",
    category: "Makeup",
    description: "Personal makeup application lesson",
    duration: 90,
    price: 150,
    commission: 50,
    isActive: true,
    bufferTime: 15
  },

  // Additional Services
  {
    id: 36,
    businessId: 1,
    name: "Hair Extensions",
    category: "Hair",
    description: "Professional hair extension installation",
    duration: 180,
    price: 400,
    commission: 50,
    isActive: true,
    bufferTime: 30
  },
  {
    id: 37,
    businessId: 1,
    name: "Perm",
    category: "Hair",
    description: "Permanent wave treatment",
    duration: 150,
    price: 180,
    commission: 48,
    isActive: true,
    bufferTime: 25
  },
  {
    id: 38,
    businessId: 1,
    name: "Hair Treatment",
    category: "Hair",
    description: "Deep conditioning hair treatment",
    duration: 45,
    price: 60,
    commission: 40,
    isActive: true,
    bufferTime: 10
  },
  {
    id: 39,
    businessId: 1,
    name: "Scalp Treatment",
    category: "Hair",
    description: "Therapeutic scalp treatment",
    duration: 30,
    price: 40,
    commission: 40,
    isActive: true,
    bufferTime: 10
  },
  {
    id: 40,
    businessId: 1,
    name: "Spa Package - 3 Hours",
    category: "Spa",
    description: "Complete spa experience with multiple treatments",
    duration: 180,
    price: 300,
    commission: 50,
    isActive: true,
    bufferTime: 30
  }
];

export const getServicesByCategory = (category: string): Service[] => {
  if (category === 'All') return mockServices;
  return mockServices.filter(service => service.category === category);
};

export const getServiceById = (id: number): Service | undefined => {
  return mockServices.find(service => service.id === id);
};

export const serviceCategories = ['All', 'Hair', 'Nails', 'Spa', 'Facials', 'Waxing', 'Makeup'];
