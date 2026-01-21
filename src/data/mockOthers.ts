import { WaitlistEntry, Package, Membership } from '../types';
import { format, addDays } from 'date-fns';

const today = new Date();

export const mockWaitlist: WaitlistEntry[] = [
  {
    id: 1,
    clientId: 125,
    clientName: "Victoria Martinez",
    clientPhone: "+1234568850",
    serviceId: 4,
    serviceName: "Balayage",
    preferredDate: format(addDays(today, 2), 'yyyy-MM-dd'),
    preferredTime: "14:00",
    priority: "high",
    status: "waiting",
    addedDate: format(today, 'yyyy-MM-dd'),
    notes: "Client wants Sarah Johnson specifically"
  },
  {
    id: 2,
    clientId: 128,
    clientName: "Marcus Thompson",
    clientPhone: "+1234568853",
    serviceId: 21,
    serviceName: "Swedish Massage - 60 min",
    preferredDate: format(addDays(today, 5), 'yyyy-MM-dd'),
    priority: "normal",
    status: "waiting",
    addedDate: format(today, 'yyyy-MM-dd')
  },
  {
    id: 3,
    clientId: 132,
    clientName: "Olivia Chen",
    clientPhone: "+1234568857",
    serviceId: 31,
    serviceName: "Bridal Makeup",
    preferredDate: format(addDays(today, 30), 'yyyy-MM-dd'),
    preferredTime: "09:00",
    priority: "high",
    status: "waiting",
    addedDate: format(today, 'yyyy-MM-dd'),
    notes: "Wedding day - needs Lisa Brown"
  }
];

export const mockPackages: Package[] = [
  {
    id: 1,
    businessId: 1,
    name: "5 Haircut Bundle",
    description: "Save on regular haircuts - perfect for maintenance",
    services: [
      { serviceId: 1, serviceName: "Haircut & Style", quantity: 5 }
    ],
    price: 320,
    savings: 55,
    validityDays: 180,
    isActive: true
  },
  {
    id: 2,
    businessId: 1,
    name: "Nail Care Package",
    description: "Monthly manicure and pedicure package",
    services: [
      { serviceId: 13, serviceName: "Gel Manicure", quantity: 4 },
      { serviceId: 14, serviceName: "Gel Pedicure", quantity: 4 }
    ],
    price: 450,
    savings: 50,
    validityDays: 120,
    isActive: true
  },
  {
    id: 3,
    businessId: 1,
    name: "Ultimate Spa Experience",
    description: "Complete relaxation package with massage and facials",
    services: [
      { serviceId: 21, serviceName: "Swedish Massage - 60 min", quantity: 3 },
      { serviceId: 24, serviceName: "Classic Facial", quantity: 3 }
    ],
    price: 480,
    savings: 45,
    validityDays: 90,
    isActive: true
  },
  {
    id: 4,
    businessId: 1,
    name: "Color & Style Bundle",
    description: "Perfect for color maintenance",
    services: [
      { serviceId: 2, serviceName: "Hair Coloring - Full", quantity: 2 },
      { serviceId: 1, serviceName: "Haircut & Style", quantity: 2 }
    ],
    price: 500,
    savings: 50,
    validityDays: 120,
    isActive: true
  },
  {
    id: 5,
    businessId: 1,
    name: "Groom's Package",
    description: "Men's grooming essentials",
    services: [
      { serviceId: 5, serviceName: "Men's Haircut", quantity: 6 },
      { serviceId: 6, serviceName: "Beard Trim & Shape", quantity: 6 }
    ],
    price: 400,
    savings: 50,
    validityDays: 180,
    isActive: true
  }
];

export const mockMemberships: Membership[] = [
  {
    id: 1,
    businessId: 1,
    tier: "silver",
    name: "Silver Membership",
    monthlyPrice: 49,
    benefits: [
      "10% off all services",
      "Priority booking",
      "Birthday month special",
      "Free product samples"
    ],
    discountPercentage: 10,
    activeMembers: 45
  },
  {
    id: 2,
    businessId: 1,
    tier: "gold",
    name: "Gold Membership",
    monthlyPrice: 89,
    benefits: [
      "15% off all services",
      "Priority booking",
      "1 free basic service per month",
      "Birthday month special",
      "Complimentary beverages",
      "Free parking"
    ],
    discountPercentage: 15,
    activeMembers: 28
  },
  {
    id: 3,
    businessId: 1,
    tier: "platinum",
    name: "Platinum Membership",
    monthlyPrice: 149,
    benefits: [
      "20% off all services",
      "VIP priority booking",
      "2 free services per month (up to $75 each)",
      "Birthday month special",
      "Complimentary beverages & snacks",
      "Free parking",
      "Exclusive events access",
      "Personal concierge service"
    ],
    discountPercentage: 20,
    activeMembers: 12
  }
];
