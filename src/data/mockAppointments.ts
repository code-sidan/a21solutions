import { Appointment } from '../types';
import { format, addDays, subDays, addHours, set } from 'date-fns';

const today = new Date();

export const mockAppointments: Appointment[] = [
  // Today's appointments
  {
    id: 1,
    businessId: 1,
    locationId: 1,
    clientId: 101,
    clientName: "Sarah Johnson",
    clientPhone: "+1234567890",
    clientEmail: "sarah.j@email.com",
    serviceId: 1,
    serviceName: "Haircut & Style",
    staffId: 1,
    staffName: "Emily Chen",
    date: format(today, 'yyyy-MM-dd'),
    startTime: "10:00",
    endTime: "11:00",
    duration: 60,
    status: "confirmed",
    price: 75,
    notes: "Client prefers layers",
    createdAt: format(subDays(today, 5), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    updatedAt: format(subDays(today, 5), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    reminderSent: true
  },
  {
    id: 2,
    businessId: 1,
    locationId: 1,
    clientId: 102,
    clientName: "Michael Brown",
    clientPhone: "+1234567891",
    serviceId: 5,
    serviceName: "Men's Haircut",
    staffId: 3,
    staffName: "David Martinez",
    date: format(today, 'yyyy-MM-dd'),
    startTime: "11:00",
    endTime: "11:45",
    duration: 45,
    status: "scheduled",
    price: 45,
    createdAt: format(subDays(today, 3), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    updatedAt: format(subDays(today, 3), "yyyy-MM-dd'T'HH:mm:ss'Z'")
  },
  {
    id: 3,
    businessId: 1,
    locationId: 1,
    clientId: 103,
    clientName: "Emily Davis",
    clientPhone: "+1234567892",
    clientEmail: "emily.d@email.com",
    serviceId: 24,
    serviceName: "Classic Facial",
    staffId: 8,
    staffName: "Rachel Kim",
    date: format(today, 'yyyy-MM-dd'),
    startTime: "12:00",
    endTime: "13:00",
    duration: 60,
    status: "in-progress",
    price: 85,
    createdAt: format(subDays(today, 7), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    updatedAt: format(today, "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    checkInTime: format(set(today, { hours: 11, minutes: 55 }), "HH:mm")
  },
  {
    id: 4,
    businessId: 1,
    locationId: 1,
    clientId: 104,
    clientName: "Jennifer Wilson",
    clientPhone: "+1234567893",
    serviceId: 13,
    serviceName: "Gel Manicure",
    staffId: 5,
    staffName: "Jessica Lee",
    date: format(today, 'yyyy-MM-dd'),
    startTime: "14:00",
    endTime: "15:00",
    duration: 60,
    status: "confirmed",
    price: 55,
    createdAt: format(subDays(today, 2), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    updatedAt: format(subDays(today, 2), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    reminderSent: true
  },
  {
    id: 5,
    businessId: 1,
    locationId: 1,
    clientId: 105,
    clientName: "David Martinez",
    clientPhone: "+1234567894",
    serviceId: 8,
    serviceName: "Hot Towel Shave",
    staffId: 3,
    staffName: "David Martinez",
    date: format(today, 'yyyy-MM-dd'),
    startTime: "15:30",
    endTime: "16:15",
    duration: 45,
    status: "scheduled",
    price: 40,
    createdAt: format(subDays(today, 1), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    updatedAt: format(subDays(today, 1), "yyyy-MM-dd'T'HH:mm:ss'Z'")
  },
  {
    id: 6,
    businessId: 1,
    locationId: 1,
    clientId: 106,
    clientName: "Jessica Taylor",
    clientPhone: "+1234567895",
    clientEmail: "jessica.t@email.com",
    serviceId: 2,
    serviceName: "Hair Coloring - Full",
    staffId: 4,
    staffName: "Sarah Johnson",
    date: format(today, 'yyyy-MM-dd'),
    startTime: "16:00",
    endTime: "19:00",
    duration: 180,
    status: "confirmed",
    price: 200,
    notes: "Client wants to go darker for winter",
    createdAt: format(subDays(today, 10), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    updatedAt: format(subDays(today, 10), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    reminderSent: true
  },

  // Tomorrow's appointments
  {
    id: 7,
    businessId: 1,
    locationId: 1,
    clientId: 107,
    clientName: "Robert Anderson",
    clientPhone: "+1234567896",
    serviceId: 5,
    serviceName: "Men's Haircut",
    staffId: 2,
    staffName: "Michael Rodriguez",
    date: format(addDays(today, 1), 'yyyy-MM-dd'),
    startTime: "09:00",
    endTime: "09:45",
    duration: 45,
    status: "scheduled",
    price: 45,
    createdAt: format(today, "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    updatedAt: format(today, "yyyy-MM-dd'T'HH:mm:ss'Z'")
  },
  {
    id: 8,
    businessId: 1,
    locationId: 1,
    clientId: 108,
    clientName: "Amanda White",
    clientPhone: "+1234567897",
    clientEmail: "amanda.w2@email.com",
    serviceId: 21,
    serviceName: "Swedish Massage - 60 min",
    staffId: 7,
    staffName: "Amanda White",
    date: format(addDays(today, 1), 'yyyy-MM-dd'),
    startTime: "10:00",
    endTime: "11:00",
    duration: 60,
    status: "confirmed",
    price: 90,
    notes: "Client prefers moderate pressure",
    createdAt: format(subDays(today, 4), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    updatedAt: format(subDays(today, 4), "yyyy-MM-dd'T'HH:mm:ss'Z'")
  },
  {
    id: 9,
    businessId: 1,
    locationId: 1,
    clientId: 109,
    clientName: "Christopher Lee",
    clientPhone: "+1234567898",
    serviceId: 6,
    serviceName: "Beard Trim & Shape",
    staffId: 3,
    staffName: "David Martinez",
    date: format(addDays(today, 1), 'yyyy-MM-dd'),
    startTime: "11:00",
    endTime: "11:30",
    duration: 30,
    status: "scheduled",
    price: 30,
    createdAt: format(today, "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    updatedAt: format(today, "yyyy-MM-dd'T'HH:mm:ss'Z'")
  },
  {
    id: 10,
    businessId: 1,
    locationId: 1,
    clientId: 110,
    clientName: "Michelle Garcia",
    clientPhone: "+1234567899",
    clientEmail: "michelle.g@email.com",
    serviceId: 4,
    serviceName: "Balayage",
    staffId: 4,
    staffName: "Sarah Johnson",
    date: format(addDays(today, 1), 'yyyy-MM-dd'),
    startTime: "13:00",
    endTime: "16:00",
    duration: 180,
    status: "confirmed",
    price: 250,
    notes: "Looking for sun-kissed blonde look",
    createdAt: format(subDays(today, 8), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    updatedAt: format(subDays(today, 8), "yyyy-MM-dd'T'HH:mm:ss'Z'")
  },

  // Day after tomorrow
  {
    id: 11,
    businessId: 1,
    locationId: 1,
    clientId: 111,
    clientName: "Daniel Thompson",
    clientPhone: "+1234568800",
    serviceId: 5,
    serviceName: "Men's Haircut",
    staffId: 2,
    staffName: "Michael Rodriguez",
    date: format(addDays(today, 2), 'yyyy-MM-dd'),
    startTime: "10:00",
    endTime: "10:45",
    duration: 45,
    status: "scheduled",
    price: 45,
    createdAt: format(today, "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    updatedAt: format(today, "yyyy-MM-dd'T'HH:mm:ss'Z'")
  },
  {
    id: 12,
    businessId: 1,
    locationId: 1,
    clientId: 112,
    clientName: "Lisa Rodriguez",
    clientPhone: "+1234568801",
    serviceId: 14,
    serviceName: "Gel Pedicure",
    staffId: 5,
    staffName: "Jessica Lee",
    date: format(addDays(today, 2), 'yyyy-MM-dd'),
    startTime: "11:00",
    endTime: "12:15",
    duration: 75,
    status: "confirmed",
    price: 70,
    createdAt: format(subDays(today, 1), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    updatedAt: format(subDays(today, 1), "yyyy-MM-dd'T'HH:mm:ss'Z'")
  },

  // Past appointments (yesterday)
  {
    id: 13,
    businessId: 1,
    locationId: 1,
    clientId: 113,
    clientName: "Kevin Miller",
    clientPhone: "+1234568802",
    serviceId: 5,
    serviceName: "Men's Haircut",
    staffId: 3,
    staffName: "David Martinez",
    date: format(subDays(today, 1), 'yyyy-MM-dd'),
    startTime: "10:00",
    endTime: "10:45",
    duration: 45,
    status: "completed",
    price: 45,
    createdAt: format(subDays(today, 5), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    updatedAt: format(subDays(today, 1), "yyyy-MM-dd'T'HH:mm:ss'Z'")
  },
  {
    id: 14,
    businessId: 1,
    locationId: 1,
    clientId: 114,
    clientName: "Nicole Harris",
    clientPhone: "+1234568803",
    clientEmail: "nicole.h@email.com",
    serviceId: 1,
    serviceName: "Haircut & Style",
    staffId: 1,
    staffName: "Emily Chen",
    date: format(subDays(today, 1), 'yyyy-MM-dd'),
    startTime: "14:00",
    endTime: "15:00",
    duration: 60,
    status: "completed",
    price: 75,
    createdAt: format(subDays(today, 6), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    updatedAt: format(subDays(today, 1), "yyyy-MM-dd'T'HH:mm:ss'Z'")
  },
  {
    id: 15,
    businessId: 1,
    locationId: 1,
    clientId: 115,
    clientName: "Brandon Clark",
    clientPhone: "+1234568804",
    serviceId: 5,
    serviceName: "Men's Haircut",
    staffId: 2,
    staffName: "Michael Rodriguez",
    date: format(subDays(today, 1), 'yyyy-MM-dd'),
    startTime: "16:00",
    endTime: "16:45",
    duration: 45,
    status: "no-show",
    price: 45,
    createdAt: format(subDays(today, 4), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    updatedAt: format(subDays(today, 1), "yyyy-MM-dd'T'HH:mm:ss'Z'")
  },

  // More appointments from past week
  {
    id: 16,
    businessId: 1,
    locationId: 1,
    clientId: 116,
    clientName: "Stephanie Lewis",
    clientPhone: "+1234568805",
    serviceId: 16,
    serviceName: "Acrylic Full Set",
    staffId: 6,
    staffName: "Maria Garcia",
    date: format(subDays(today, 3), 'yyyy-MM-dd'),
    startTime: "13:00",
    endTime: "14:30",
    duration: 90,
    status: "completed",
    price: 80,
    createdAt: format(subDays(today, 10), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    updatedAt: format(subDays(today, 3), "yyyy-MM-dd'T'HH:mm:ss'Z'")
  },
  {
    id: 17,
    businessId: 1,
    locationId: 1,
    clientId: 117,
    clientName: "Gregory Walker",
    clientPhone: "+1234568806",
    serviceId: 5,
    serviceName: "Men's Haircut",
    staffId: 2,
    staffName: "Michael Rodriguez",
    date: format(subDays(today, 4), 'yyyy-MM-dd'),
    startTime: "11:00",
    endTime: "11:45",
    duration: 45,
    status: "completed",
    price: 45,
    createdAt: format(subDays(today, 8), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    updatedAt: format(subDays(today, 4), "yyyy-MM-dd'T'HH:mm:ss'Z'")
  },
  {
    id: 18,
    businessId: 1,
    locationId: 1,
    clientId: 118,
    clientName: "Rachel Young",
    clientPhone: "+1234568807",
    clientEmail: "rachel.y@email.com",
    serviceId: 22,
    serviceName: "Deep Tissue Massage - 60 min",
    staffId: 7,
    staffName: "Amanda White",
    date: format(subDays(today, 5), 'yyyy-MM-dd'),
    startTime: "14:00",
    endTime: "15:00",
    duration: 60,
    status: "completed",
    price: 100,
    createdAt: format(subDays(today, 12), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    updatedAt: format(subDays(today, 5), "yyyy-MM-dd'T'HH:mm:ss'Z'")
  },
  {
    id: 19,
    businessId: 1,
    locationId: 1,
    clientId: 119,
    clientName: "Patrick King",
    clientPhone: "+1234568808",
    serviceId: 8,
    serviceName: "Hot Towel Shave",
    staffId: 3,
    staffName: "David Martinez",
    date: format(subDays(today, 5), 'yyyy-MM-dd'),
    startTime: "10:00",
    endTime: "10:45",
    duration: 45,
    status: "completed",
    price: 40,
    createdAt: format(subDays(today, 8), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    updatedAt: format(subDays(today, 5), "yyyy-MM-dd'T'HH:mm:ss'Z'")
  },
  {
    id: 20,
    businessId: 1,
    locationId: 1,
    clientId: 120,
    clientName: "Angela Scott",
    clientPhone: "+1234568809",
    serviceId: 3,
    serviceName: "Highlights - Partial",
    staffId: 1,
    staffName: "Emily Chen",
    date: format(subDays(today, 6), 'yyyy-MM-dd'),
    startTime: "15:00",
    endTime: "17:00",
    duration: 120,
    status: "completed",
    price: 150,
    createdAt: format(subDays(today, 15), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    updatedAt: format(subDays(today, 6), "yyyy-MM-dd'T'HH:mm:ss'Z'")
  },

  // Cancelled appointment
  {
    id: 21,
    businessId: 1,
    locationId: 1,
    clientId: 101,
    clientName: "Sarah Johnson",
    clientPhone: "+1234567890",
    serviceId: 1,
    serviceName: "Haircut & Style",
    staffId: 1,
    staffName: "Emily Chen",
    date: format(subDays(today, 2), 'yyyy-MM-dd'),
    startTime: "10:00",
    endTime: "11:00",
    duration: 60,
    status: "cancelled",
    price: 75,
    notes: "Client rescheduled due to illness",
    createdAt: format(subDays(today, 10), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    updatedAt: format(subDays(today, 3), "yyyy-MM-dd'T'HH:mm:ss'Z'")
  },

  // More upcoming appointments (next week)
  {
    id: 22,
    businessId: 1,
    locationId: 1,
    clientId: 103,
    clientName: "Emily Davis",
    clientPhone: "+1234567892",
    clientEmail: "emily.d@email.com",
    serviceId: 25,
    serviceName: "Anti-Aging Facial",
    staffId: 8,
    staffName: "Rachel Kim",
    date: format(addDays(today, 5), 'yyyy-MM-dd'),
    startTime: "11:00",
    endTime: "12:15",
    duration: 75,
    status: "scheduled",
    price: 120,
    createdAt: format(today, "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    updatedAt: format(today, "yyyy-MM-dd'T'HH:mm:ss'Z'")
  },
  {
    id: 23,
    businessId: 1,
    locationId: 1,
    clientId: 108,
    clientName: "Amanda White",
    clientPhone: "+1234567897",
    serviceId: 23,
    serviceName: "Hot Stone Massage - 90 min",
    staffId: 7,
    staffName: "Amanda White",
    date: format(addDays(today, 7), 'yyyy-MM-dd'),
    startTime: "14:00",
    endTime: "15:30",
    duration: 90,
    status: "scheduled",
    price: 140,
    createdAt: format(today, "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    updatedAt: format(today, "yyyy-MM-dd'T'HH:mm:ss'Z'")
  }
];

// Generate more appointments to reach 50+
for (let i = 24; i <= 60; i++) {
  const daysOffset = (i % 15) - 7; // Mix of past and future dates
  const clientIndex = (i % 20) + 101;
  const serviceIds = [1, 5, 11, 12, 13, 21, 24];
  const serviceId = serviceIds[i % serviceIds.length];
  const staffIds = [1, 2, 3, 5, 7, 8];
  const staffId = staffIds[i % staffIds.length];
  const statuses: Appointment['status'][] = daysOffset < 0 
    ? ['completed', 'completed', 'completed', 'no-show', 'cancelled']
    : ['scheduled', 'confirmed'];
  const status = statuses[i % statuses.length];
  
  const startHour = 9 + (i % 8);
  const startTime = `${String(startHour).padStart(2, '0')}:00`;
  const endTime = `${String(startHour + 1).padStart(2, '0')}:00`;

  mockAppointments.push({
    id: i,
    businessId: 1,
    locationId: 1,
    clientId: clientIndex,
    clientName: `Client ${clientIndex}`,
    clientPhone: `+12345678${String(clientIndex).padStart(2, '0')}`,
    serviceId: serviceId,
    serviceName: "Service Name",
    staffId: staffId,
    staffName: `Staff ${staffId}`,
    date: format(addDays(today, daysOffset), 'yyyy-MM-dd'),
    startTime: startTime,
    endTime: endTime,
    duration: 60,
    status: status,
    price: 75,
    createdAt: format(subDays(today, Math.abs(daysOffset) + 5), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    updatedAt: format(addDays(today, Math.min(daysOffset, 0)), "yyyy-MM-dd'T'HH:mm:ss'Z'")
  });
}

export const getAppointmentById = (id: number): Appointment | undefined => {
  return mockAppointments.find(apt => apt.id === id);
};

export const getAppointmentsByDate = (date: string): Appointment[] => {
  return mockAppointments.filter(apt => apt.date === date);
};

export const getAppointmentsByStaff = (staffId: number): Appointment[] => {
  return mockAppointments.filter(apt => apt.staffId === staffId);
};

export const getAppointmentsByClient = (clientId: number): Appointment[] => {
  return mockAppointments.filter(apt => apt.clientId === clientId);
};

export const getTodaysAppointments = (): Appointment[] => {
  return getAppointmentsByDate(format(today, 'yyyy-MM-dd'));
};

export const getUpcomingAppointments = (): Appointment[] => {
  const todayStr = format(today, 'yyyy-MM-dd');
  return mockAppointments
    .filter(apt => apt.date >= todayStr && apt.status !== 'completed' && apt.status !== 'cancelled')
    .sort((a, b) => {
      const dateCompare = a.date.localeCompare(b.date);
      if (dateCompare !== 0) return dateCompare;
      return a.startTime.localeCompare(b.startTime);
    });
};
