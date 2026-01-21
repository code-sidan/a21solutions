import { DashboardStats, ReportData } from '../types';
import { format, subDays } from 'date-fns';

const today = new Date();

export const mockDashboardStats: DashboardStats = {
  today: {
    totalAppointments: 6,
    completed: 1,
    upcoming: 5,
    revenue: 565,
    newClients: 2
  },
  thisWeek: {
    appointments: 28,
    revenue: 2450,
    noShows: 2,
    cancellations: 3
  },
  thisMonth: {
    appointments: 156,
    revenue: 18750,
    newClients: 12,
    returningClients: 89
  }
};

export const mockReportData: ReportData = {
  revenue: {
    total: 18750,
    avgTransactionValue: 120.19,
    byService: [
      { name: "Hair Services", value: 8500 },
      { name: "Nail Services", value: 4200 },
      { name: "Spa Services", value: 3800 },
      { name: "Facials", value: 1500 },
      { name: "Makeup", value: 750 }
    ],
    trend: [
      { date: format(subDays(today, 29), 'yyyy-MM-dd'), amount: 520 },
      { date: format(subDays(today, 28), 'yyyy-MM-dd'), amount: 680 },
      { date: format(subDays(today, 27), 'yyyy-MM-dd'), amount: 590 },
      { date: format(subDays(today, 26), 'yyyy-MM-dd'), amount: 720 },
      { date: format(subDays(today, 25), 'yyyy-MM-dd'), amount: 450 },
      { date: format(subDays(today, 24), 'yyyy-MM-dd'), amount: 380 },
      { date: format(subDays(today, 23), 'yyyy-MM-dd'), amount: 410 },
      { date: format(subDays(today, 22), 'yyyy-MM-dd'), amount: 650 },
      { date: format(subDays(today, 21), 'yyyy-MM-dd'), amount: 780 },
      { date: format(subDays(today, 20), 'yyyy-MM-dd'), amount: 620 },
      { date: format(subDays(today, 19), 'yyyy-MM-dd'), amount: 540 },
      { date: format(subDays(today, 18), 'yyyy-MM-dd'), amount: 490 },
      { date: format(subDays(today, 17), 'yyyy-MM-dd'), amount: 320 },
      { date: format(subDays(today, 16), 'yyyy-MM-dd'), amount: 380 },
      { date: format(subDays(today, 15), 'yyyy-MM-dd'), amount: 710 },
      { date: format(subDays(today, 14), 'yyyy-MM-dd'), amount: 830 },
      { date: format(subDays(today, 13), 'yyyy-MM-dd'), amount: 690 },
      { date: format(subDays(today, 12), 'yyyy-MM-dd'), amount: 580 },
      { date: format(subDays(today, 11), 'yyyy-MM-dd'), amount: 520 },
      { date: format(subDays(today, 10), 'yyyy-MM-dd'), amount: 410 },
      { date: format(subDays(today, 9), 'yyyy-MM-dd'), amount: 390 },
      { date: format(subDays(today, 8), 'yyyy-MM-dd'), amount: 740 },
      { date: format(subDays(today, 7), 'yyyy-MM-dd'), amount: 850 },
      { date: format(subDays(today, 6), 'yyyy-MM-dd'), amount: 720 },
      { date: format(subDays(today, 5), 'yyyy-MM-dd'), amount: 640 },
      { date: format(subDays(today, 4), 'yyyy-MM-dd'), amount: 550 },
      { date: format(subDays(today, 3), 'yyyy-MM-dd'), amount: 380 },
      { date: format(subDays(today, 2), 'yyyy-MM-dd'), amount: 420 },
      { date: format(subDays(today, 1), 'yyyy-MM-dd'), amount: 780 },
      { date: format(today, 'yyyy-MM-dd'), amount: 565 }
    ]
  },
  appointments: {
    total: 156,
    completed: 132,
    cancelled: 12,
    noShows: 12,
    byStatus: [
      { status: "Completed", count: 132 },
      { status: "Scheduled", count: 24 },
      { status: "Confirmed", count: 18 },
      { status: "Cancelled", count: 12 },
      { status: "No-Show", count: 12 }
    ]
  },
  staff: [
    {
      id: 1,
      name: "Emily Chen",
      appointments: 42,
      revenue: 3850,
      utilizationRate: 87,
      avgRating: 4.9
    },
    {
      id: 4,
      name: "Sarah Johnson",
      appointments: 38,
      revenue: 4200,
      utilizationRate: 89,
      avgRating: 4.95
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      appointments: 35,
      revenue: 2100,
      utilizationRate: 82,
      avgRating: 4.8
    },
    {
      id: 3,
      name: "David Martinez",
      appointments: 32,
      revenue: 1890,
      utilizationRate: 78,
      avgRating: 4.7
    },
    {
      id: 5,
      name: "Jessica Lee",
      appointments: 28,
      revenue: 1960,
      utilizationRate: 75,
      avgRating: 4.85
    },
    {
      id: 7,
      name: "Amanda White",
      appointments: 24,
      revenue: 2400,
      utilizationRate: 72,
      avgRating: 4.92
    },
    {
      id: 8,
      name: "Rachel Kim",
      appointments: 22,
      revenue: 2090,
      utilizationRate: 68,
      avgRating: 4.88
    },
    {
      id: 6,
      name: "Maria Garcia",
      appointments: 20,
      revenue: 1400,
      utilizationRate: 65,
      avgRating: 4.8
    },
    {
      id: 9,
      name: "Lisa Brown",
      appointments: 18,
      revenue: 2250,
      utilizationRate: 62,
      avgRating: 4.93
    },
    {
      id: 10,
      name: "Jennifer Taylor",
      appointments: 15,
      revenue: 980,
      utilizationRate: 55,
      avgRating: 4.6
    }
  ],
  clients: {
    new: 12,
    returning: 89,
    retentionRate: 88.1,
    topClients: [
      { id: 108, name: "Amanda White", spent: 4050 },
      { id: 103, name: "Emily Davis", spent: 2840 },
      { id: 110, name: "Michelle Garcia", spent: 2520 },
      { id: 114, name: "Nicole Harris", spent: 2700 },
      { id: 118, name: "Rachel Young", spent: 3420 },
      { id: 112, name: "Lisa Rodriguez", spent: 2340 },
      { id: 120, name: "Angela Scott", spent: 2125 },
      { id: 106, name: "Jessica Taylor", spent: 1980 },
      { id: 101, name: "Sarah Johnson", spent: 1850 },
      { id: 116, name: "Stephanie Lewis", spent: 1600 }
    ]
  },
  services: {
    mostBooked: [
      { name: "Haircut & Style", count: 45 },
      { name: "Men's Haircut", count: 38 },
      { name: "Gel Manicure", count: 28 },
      { name: "Hair Coloring - Full", count: 22 },
      { name: "Gel Pedicure", count: 20 },
      { name: "Balayage", count: 18 },
      { name: "Classic Facial", count: 15 },
      { name: "Swedish Massage - 60 min", count: 12 },
      { name: "Highlights - Partial", count: 11 },
      { name: "Beard Trim & Shape", count: 10 }
    ],
    revenueByService: [
      { name: "Balayage", revenue: 4500 },
      { name: "Hair Coloring - Full", revenue: 4400 },
      { name: "Haircut & Style", revenue: 3375 },
      { name: "Bridal Makeup", revenue: 2250 },
      { name: "Deep Tissue Massage - 60 min", revenue: 2100 },
      { name: "Men's Haircut", revenue: 1710 },
      { name: "Gel Manicure", revenue: 1540 },
      { name: "Anti-Aging Facial", revenue: 1440 },
      { name: "Gel Pedicure", revenue: 1400 },
      { name: "Highlights - Partial", revenue: 1650 }
    ]
  },
  revenueByDay: [
    { date: format(subDays(today, 6), 'MMM dd'), amount: 720 },
    { date: format(subDays(today, 5), 'MMM dd'), amount: 640 },
    { date: format(subDays(today, 4), 'MMM dd'), amount: 550 },
    { date: format(subDays(today, 3), 'MMM dd'), amount: 380 },
    { date: format(subDays(today, 2), 'MMM dd'), amount: 420 },
    { date: format(subDays(today, 1), 'MMM dd'), amount: 780 },
    { date: format(today, 'MMM dd'), amount: 565 }
  ],
  topServices: [
    { name: "Balayage", count: 18, revenue: 4500 },
    { name: "Hair Coloring", count: 22, revenue: 4400 },
    { name: "Haircut & Style", count: 45, revenue: 3375 },
    { name: "Bridal Makeup", count: 9, revenue: 2250 },
    { name: "Deep Tissue Massage", count: 14, revenue: 2100 }
  ],
  staffPerformance: [
    { name: "Sarah Johnson", appointments: 38, revenue: 4200, rating: 4.9 },
    { name: "Emily Chen", appointments: 42, revenue: 3850, rating: 4.8 },
    { name: "Amanda White", appointments: 24, revenue: 2400, rating: 4.7 },
    { name: "Michael Rodriguez", appointments: 35, revenue: 2100, rating: 4.6 },
    { name: "Rachel Kim", appointments: 22, revenue: 2090, rating: 4.8 }
  ],
  peakHours: [
    { hour: "9 AM", bookings: 8 },
    { hour: "10 AM", bookings: 15 },
    { hour: "11 AM", bookings: 18 },
    { hour: "12 PM", bookings: 12 },
    { hour: "1 PM", bookings: 10 },
    { hour: "2 PM", bookings: 20 },
    { hour: "3 PM", bookings: 22 },
    { hour: "4 PM", bookings: 19 },
    { hour: "5 PM", bookings: 16 },
    { hour: "6 PM", bookings: 12 },
    { hour: "7 PM", bookings: 8 }
  ]
};

export const peakHoursData = [
  { hour: "09:00", appointments: 8 },
  { hour: "10:00", appointments: 15 },
  { hour: "11:00", appointments: 18 },
  { hour: "12:00", appointments: 12 },
  { hour: "13:00", appointments: 10 },
  { hour: "14:00", appointments: 20 },
  { hour: "15:00", appointments: 22 },
  { hour: "16:00", appointments: 19 },
  { hour: "17:00", appointments: 16 },
  { hour: "18:00", appointments: 12 },
  { hour: "19:00", appointments: 8 }
];
