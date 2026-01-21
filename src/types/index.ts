// User & Authentication
export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  role: 'owner' | 'manager' | 'receptionist' | 'provider';
  businessId: number;
  locationId?: number;
  avatar?: string;
}

// Business
export interface Business {
  id: number;
  name: string;
  logo?: string;
  email: string;
  phone: string;
  address: string;
  website?: string;
  timezone: string;
  currency: string;
  locations: Location[];
}

export interface Location {
  id: number;
  businessId: number;
  name: string;
  address: string;
  phone: string;
  email?: string;
  managerId?: number;
  status: 'active' | 'inactive';
  workingHours: WorkingHours;
}

export interface WorkingHours {
  monday?: DaySchedule;
  tuesday?: DaySchedule;
  wednesday?: DaySchedule;
  thursday?: DaySchedule;
  friday?: DaySchedule;
  saturday?: DaySchedule;
  sunday?: DaySchedule;
}

export interface DaySchedule {
  isOpen: boolean;
  start: string; // "09:00"
  end: string; // "18:00"
  breaks: TimeSlot[];
}

export interface TimeSlot {
  start: string;
  end: string;
}

// Appointments
export interface Appointment {
  id: number;
  businessId: number;
  locationId: number;
  clientId: number;
  clientName: string;
  clientPhone: string;
  clientEmail?: string;
  serviceId: number;
  serviceName: string;
  staffId: number;
  staffName: string;
  date: string; // "2024-12-30"
  startTime: string; // "10:00"
  endTime: string; // "11:00"
  duration: number; // minutes
  status: 'scheduled' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled' | 'no-show';
  price: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  reminderSent?: boolean;
  checkInTime?: string;
}

// Clients
export interface Client {
  id: number;
  businessId: number;
  name: string;
  email?: string;
  phone: string;
  avatar?: string;
  birthday?: string;
  gender?: 'male' | 'female' | 'other';
  address?: string;
  joinDate: string;
  totalVisits: number;
  totalSpent: number;
  lastVisit?: string;
  preferredServices: string[];
  preferredStaff: string[];
  tags: string[];
  notes?: string;
  allergies?: string;
  status: 'active' | 'inactive';
}

export interface ClientPhoto {
  id: number;
  clientId: number;
  url: string;
  date: string;
  serviceId: number;
  serviceName: string;
  notes?: string;
}

export interface ClientNote {
  id: number;
  clientId: number;
  staffId: number;
  staffName: string;
  content: string;
  createdAt: string;
}

// Staff
export interface Staff {
  id: number;
  businessId: number;
  locationId: number;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  role: string;
  specialties: string[];
  services: number[]; // service IDs they can provide
  rating: number;
  totalAppointments: number;
  status: 'active' | 'on-break' | 'off';
  workingHours: WorkingHours;
  hourlyRate?: number;
  commissionRate?: number;
  joinDate: string;
  reviewCount?: number;
}

// Services
export interface Service {
  id: number;
  businessId: number;
  name: string;
  category: string;
  description?: string;
  duration: number; // minutes
  price: number;
  commission: number; // percentage
  isActive: boolean;
  image?: string;
  bufferTime?: number; // minutes after service
  resources?: number[]; // resource IDs required
  variants?: ServiceVariant[];
}

export interface ServiceVariant {
  id: number;
  name: string;
  duration: number;
  price: number;
}

// Resources
export interface Resource {
  id: number;
  locationId: number;
  type: 'room' | 'equipment' | 'chair';
  name: string;
  capacity: number;
  status: 'available' | 'in-use' | 'maintenance';
}

// Waitlist
export interface WaitlistEntry {
  id: number;
  clientId: number;
  clientName: string;
  clientPhone: string;
  serviceId: number;
  serviceName: string;
  preferredDate?: string;
  preferredTime?: string;
  priority: 'normal' | 'high';
  status: 'waiting' | 'notified' | 'booked' | 'expired';
  addedDate: string;
  notes?: string;
}

// Packages & Memberships
export interface Package {
  id: number;
  businessId: number;
  name: string;
  description?: string;
  services: PackageService[];
  price: number;
  savings: number;
  validityDays: number;
  isActive: boolean;
}

export interface PackageService {
  serviceId: number;
  serviceName: string;
  quantity: number;
}

export interface Membership {
  id: number;
  businessId: number;
  tier: 'silver' | 'gold' | 'platinum';
  name: string;
  monthlyPrice: number;
  benefits: string[];
  discountPercentage: number;
  activeMembers: number;
}

// Marketing
export interface Campaign {
  id: number;
  businessId: number;
  name: string;
  type: 'birthday' | 'win-back' | 'promotional' | 'review-request';
  targetAudience: string[];
  message: string;
  channels: ('sms' | 'email' | 'whatsapp')[];
  status: 'draft' | 'scheduled' | 'sent' | 'completed';
  scheduledDate?: string;
  sentDate?: string;
  recipients: number;
  opened: number;
  clicked: number;
}

export interface Offer {
  id: number;
  businessId: number;
  title: string;
  description?: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  validFrom: string;
  validTo: string;
  applicableServices: number[];
  promoCode?: string;
  isActive: boolean;
  usageCount: number;
}

// Analytics
export interface DashboardStats {
  today: {
    totalAppointments: number;
    completed: number;
    upcoming: number;
    revenue: number;
    newClients: number;
  };
  thisWeek: {
    appointments: number;
    revenue: number;
    noShows: number;
    cancellations: number;
  };
  thisMonth: {
    appointments: number;
    revenue: number;
    newClients: number;
    returningClients: number;
  };
}

export interface ReportData {
  revenue: {
    total: number;
    byService: { name: string; value: number }[];
    trend: { date: string; amount: number }[];
    avgTransactionValue: number;
  };
  appointments: {
    total: number;
    completed: number;
    cancelled: number;
    noShows: number;
    byStatus: { status: string; count: number }[];
  };
  staff: StaffPerformance[];
  clients: {
    new: number;
    returning: number;
    retentionRate: number;
    topClients: { id: number; name: string; spent: number }[];
  };
  services: {
    mostBooked: { name: string; count: number }[];
    revenueByService: { name: string; revenue: number }[];
  };
  revenueByDay?: { date: string; amount: number }[];
  topServices?: { name: string; count: number; revenue: number }[];
  staffPerformance?: { name: string; appointments: number; revenue: number; rating: number }[];
  peakHours?: { hour: string; bookings: number }[];
}

export interface StaffPerformance {
  id: number;
  name: string;
  appointments: number;
  revenue: number;
  utilizationRate: number;
  avgRating: number;
}

// WhatsApp
export interface WhatsAppConversation {
  id: number;
  clientId: number;
  clientName: string;
  clientPhone: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  messages: WhatsAppMessage[];
}

export interface WhatsAppMessage {
  id: number;
  conversationId: number;
  sender: 'client' | 'bot' | 'staff';
  content: string;
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
}

// Form types
export interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface SignUpFormData {
  businessName: string;
  ownerName: string;
  email: string;
  phone: string;
  password: string;
  acceptTerms: boolean;
}

export interface BookingFormData {
  serviceId: number;
  staffId: number;
  date: string;
  time: string;
  clientName: string;
  clientPhone: string;
  clientEmail?: string;
  notes?: string;
}

// Invoices
export interface Invoice {
  id: number;
  invoiceNumber: string;
  businessId: number;
  clientId: number;
  clientName: string;
  clientEmail?: string;
  clientPhone: string;
  clientAddress?: string;
  appointmentId?: number;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  taxRate: number; // percentage
  discount: number;
  discountType?: 'percentage' | 'fixed';
  total: number;
  amountPaid: number;
  balanceDue: number;
  status: 'draft' | 'sent' | 'paid' | 'partially-paid' | 'overdue' | 'cancelled';
  paymentMethod?: 'cash' | 'card' | 'bank-transfer' | 'upi' | 'other';
  notes?: string;
  terms?: string;
  issueDate: string;
  dueDate: string;
  paidDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface InvoiceItem {
  id: number;
  serviceId?: number;
  productId?: number;
  name: string;
  description?: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  total: number;
}

export interface InvoiceFormData {
  clientId: number;
  items: InvoiceItem[];
  taxRate: number;
  discount: number;
  discountType: 'percentage' | 'fixed';
  dueDate: string;
  notes?: string;
  terms?: string;
}
