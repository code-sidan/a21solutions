import { Campaign, Offer } from '../types';
import { format, addDays, subDays } from 'date-fns';

const today = new Date();

export const mockCampaigns: Campaign[] = [
  {
    id: 1,
    businessId: 1,
    name: "Holiday Special - 20% Off",
    type: "promotional",
    targetAudience: ["All Clients", "VIP Clients"],
    message: "🎄 Holiday Special! Get 20% off on all hair services this December. Book now!",
    channels: ["sms", "email", "whatsapp"],
    status: "completed",
    sentDate: format(subDays(today, 15), 'yyyy-MM-dd'),
    recipients: 145,
    opened: 98,
    clicked: 42
  },
  {
    id: 2,
    businessId: 1,
    name: "Birthday Greetings - December",
    type: "birthday",
    targetAudience: ["All Clients"],
    message: "🎂 Happy Birthday! Enjoy a complimentary upgrade on your next visit. Valid for 30 days!",
    channels: ["sms", "whatsapp"],
    status: "sent",
    sentDate: format(today, 'yyyy-MM-dd'),
    recipients: 12,
    opened: 10,
    clicked: 5
  },
  {
    id: 3,
    businessId: 1,
    name: "Win-back Campaign - Inactive Clients",
    type: "win-back",
    targetAudience: ["Inactive Clients"],
    message: "We miss you! Come back and enjoy 15% off your next service. We'd love to see you again! 💕",
    channels: ["email", "sms"],
    status: "completed",
    sentDate: format(subDays(today, 8), 'yyyy-MM-dd'),
    recipients: 34,
    opened: 24,
    clicked: 12
  },
  {
    id: 4,
    businessId: 1,
    name: "Review Request - Recent Clients",
    type: "review-request",
    targetAudience: ["All Clients"],
    message: "Thanks for your recent visit! We'd love to hear about your experience. Leave us a review! ⭐",
    channels: ["sms", "email"],
    status: "sent",
    sentDate: format(subDays(today, 2), 'yyyy-MM-dd'),
    recipients: 28,
    opened: 22,
    clicked: 15
  },
  {
    id: 5,
    businessId: 1,
    name: "New Year Special Preview",
    type: "promotional",
    targetAudience: ["VIP Clients", "Regular"],
    message: "🎊 New Year, New You! Book any package service in January and save 25%!",
    channels: ["email", "whatsapp"],
    status: "scheduled",
    scheduledDate: format(addDays(today, 3), 'yyyy-MM-dd'),
    recipients: 87,
    opened: 0,
    clicked: 0
  }
];

export const mockOffers: Offer[] = [
  {
    id: 1,
    businessId: 1,
    title: "Holiday Hair Special",
    description: "20% off all hair coloring services",
    discountType: "percentage",
    discountValue: 20,
    validFrom: format(subDays(today, 15), 'yyyy-MM-dd'),
    validTo: format(addDays(today, 15), 'yyyy-MM-dd'),
    applicableServices: [2, 3, 4, 7],
    promoCode: "HOLIDAY20",
    isActive: true,
    usageCount: 18
  },
  {
    id: 2,
    businessId: 1,
    title: "New Client Special",
    description: "$25 off first visit",
    discountType: "fixed",
    discountValue: 25,
    validFrom: format(subDays(today, 30), 'yyyy-MM-dd'),
    validTo: format(addDays(today, 60), 'yyyy-MM-dd'),
    applicableServices: [1, 2, 3, 4, 5],
    promoCode: "NEWCLIENT25",
    isActive: true,
    usageCount: 12
  },
  {
    id: 3,
    businessId: 1,
    title: "Spa Package Deal",
    description: "Buy any massage, get 50% off facial",
    discountType: "percentage",
    discountValue: 50,
    validFrom: format(today, 'yyyy-MM-dd'),
    validTo: format(addDays(today, 30), 'yyyy-MM-dd'),
    applicableServices: [24, 25, 26, 27],
    promoCode: "SPADEAL50",
    isActive: true,
    usageCount: 8
  },
  {
    id: 4,
    businessId: 1,
    title: "Nail Art Special",
    description: "Free nail art with any manicure/pedicure",
    discountType: "percentage",
    discountValue: 100,
    validFrom: format(today, 'yyyy-MM-dd'),
    validTo: format(addDays(today, 14), 'yyyy-MM-dd'),
    applicableServices: [15],
    promoCode: "NAILART",
    isActive: true,
    usageCount: 24
  },
  {
    id: 5,
    businessId: 1,
    title: "Referral Bonus",
    description: "$15 off when you refer a friend",
    discountType: "fixed",
    discountValue: 15,
    validFrom: format(subDays(today, 60), 'yyyy-MM-dd'),
    validTo: format(addDays(today, 90), 'yyyy-MM-dd'),
    applicableServices: [1, 2, 3, 4, 5, 11, 12, 13, 14],
    promoCode: "REFER15",
    isActive: true,
    usageCount: 34
  }
];
