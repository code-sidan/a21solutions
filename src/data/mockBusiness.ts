import { Business } from '../types';

export const mockBusiness: Business = {
  id: 1,
  name: "A21 Solutions",
  logo: "https://ui-avatars.com/api/?name=Glamour+Salon&background=8B5CF6&color=fff&size=128",
  email: "info@glamoursalon.com",
  phone: "+1234567890",
  address: "123 Beauty Street, New York, NY 10001",
  website: "https://glamoursalon.com",
  timezone: "America/New_York",
  currency: "USD",
  locations: [
    {
      id: 1,
      businessId: 1,
      name: "Downtown Branch",
      address: "123 Beauty Street, New York, NY 10001",
      phone: "+1234567890",
      email: "downtown@glamoursalon.com",
      managerId: 2,
      status: "active",
      workingHours: {
        monday: { isOpen: true, start: "09:00", end: "20:00", breaks: [{ start: "13:00", end: "14:00" }] },
        tuesday: { isOpen: true, start: "09:00", end: "20:00", breaks: [{ start: "13:00", end: "14:00" }] },
        wednesday: { isOpen: true, start: "09:00", end: "20:00", breaks: [{ start: "13:00", end: "14:00" }] },
        thursday: { isOpen: true, start: "09:00", end: "20:00", breaks: [{ start: "13:00", end: "14:00" }] },
        friday: { isOpen: true, start: "09:00", end: "21:00", breaks: [{ start: "13:00", end: "14:00" }] },
        saturday: { isOpen: true, start: "10:00", end: "19:00", breaks: [] },
        sunday: { isOpen: true, start: "10:00", end: "18:00", breaks: [] }
      }
    },
    {
      id: 2,
      businessId: 1,
      name: "Uptown Branch",
      address: "456 Style Avenue, New York, NY 10002",
      phone: "+1234567891",
      email: "uptown@glamoursalon.com",
      managerId: 2,
      status: "active",
      workingHours: {
        monday: { isOpen: true, start: "09:00", end: "20:00", breaks: [{ start: "13:00", end: "14:00" }] },
        tuesday: { isOpen: true, start: "09:00", end: "20:00", breaks: [{ start: "13:00", end: "14:00" }] },
        wednesday: { isOpen: true, start: "09:00", end: "20:00", breaks: [{ start: "13:00", end: "14:00" }] },
        thursday: { isOpen: true, start: "09:00", end: "20:00", breaks: [{ start: "13:00", end: "14:00" }] },
        friday: { isOpen: true, start: "09:00", end: "21:00", breaks: [{ start: "13:00", end: "14:00" }] },
        saturday: { isOpen: true, start: "10:00", end: "19:00", breaks: [] },
        sunday: { isOpen: true, start: "10:00", end: "18:00", breaks: [] }
      }
    }
  ]
};
