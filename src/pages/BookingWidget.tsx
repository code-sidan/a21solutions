import React, { useState, useEffect } from 'react';
import { Clock, User, Phone, Mail, MessageSquare, Check, ChevronRight, ChevronLeft, Star, MapPin } from 'lucide-react';
import { Button, Card, Input } from '../components/ui';
import { format, addDays, startOfWeek, addWeeks, isSameDay } from 'date-fns';
import { mockServices } from '../data/mockServices';
import { mockStaff } from '../data/mockStaff';
import { mockBusiness } from '../data/mockBusiness';
import { Service, Staff, DaySchedule } from '../types';
import toast from 'react-hot-toast';

type BookingStep = 'service' | 'staff' | 'datetime' | 'details' | 'confirmation';

interface BookingData {
  service?: Service;
  staff?: Staff;
  date?: Date;
  time?: string;
  clientName?: string;
  clientPhone?: string;
  clientEmail?: string;
  notes?: string;
}

const BookingWidget: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<BookingStep>('service');
  const [bookingData, setBookingData] = useState<BookingData>({});
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [currentWeek, setCurrentWeek] = useState<Date>(startOfWeek(new Date()));
  const [availableTimeSlots, setAvailableTimeSlots] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const business = mockBusiness;
  const categories = ['All', ...Array.from(new Set(mockServices.filter(s => s.isActive).map(s => s.category)))];

  // Filter services by category
  const filteredServices = selectedCategory === 'All' 
    ? mockServices.filter(s => s.isActive)
    : mockServices.filter(s => s.isActive && s.category === selectedCategory);

  // Filter staff based on selected service
  const availableStaff = bookingData.service
    ? mockStaff.filter(s => s.status === 'active' && s.services.includes(bookingData.service!.id))
    : mockStaff.filter(s => s.status === 'active');

  // Generate time slots based on staff availability
  useEffect(() => {
    if (bookingData.staff && selectedDate) {
      const dayName = format(selectedDate, 'EEEE').toLowerCase();
      const daySchedule = bookingData.staff.workingHours[dayName as keyof typeof bookingData.staff.workingHours] as DaySchedule | undefined;
      
      if (daySchedule && daySchedule.isOpen) {
        const slots: string[] = [];
        const [startHour, startMin] = daySchedule.start.split(':').map(Number);
        const [endHour, endMin] = daySchedule.end.split(':').map(Number);
        
        const now = new Date();
        const isToday = isSameDay(selectedDate, now);
        const currentHour24 = now.getHours();
        const currentMinute = now.getMinutes();
        
        let hour = startHour;
        let minute = startMin;
        
        while (hour < endHour || (hour === endHour && minute < endMin)) {
          // Skip past time slots if it's today
          const isPastTime = isToday && (hour < currentHour24 || (hour === currentHour24 && minute <= currentMinute));
          
          if (!isPastTime) {
            const timeString = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
            
            // Check if time is not in break
            const isBreak = daySchedule.breaks?.some(breakTime => {
              const [breakStartHour] = breakTime.start.split(':').map(Number);
              const [breakEndHour] = breakTime.end.split(':').map(Number);
              return hour >= breakStartHour && hour < breakEndHour;
            }) || false;
            
            if (!isBreak) {
              slots.push(timeString);
            }
          }
          
          // Increment by 30 minutes
          minute += 30;
          if (minute >= 60) {
            hour += 1;
            minute = 0;
          }
        }
        
        setAvailableTimeSlots(slots);
      } else {
        setAvailableTimeSlots([]);
      }
    } else {
      setAvailableTimeSlots([]);
    }
  }, [bookingData.staff, selectedDate]);

  const handleServiceSelect = (service: Service) => {
    setBookingData({ ...bookingData, service });
    setCurrentStep('staff');
  };

  const handleStaffSelect = (staff: Staff) => {
    setBookingData({ ...bookingData, staff });
    setCurrentStep('datetime');
  };

  const handleDateTimeSelect = (date: Date, time: string) => {
    setBookingData({ ...bookingData, date, time });
    setCurrentStep('details');
  };

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentStep('confirmation');
  };

  const handleConfirmBooking = () => {
    // Here you would typically make an API call to create the booking
    toast.success('Booking confirmed! We\'ll send you a confirmation via WhatsApp.');
    
    // Reset the form after a delay
    setTimeout(() => {
      setCurrentStep('service');
      setBookingData({});
      setSelectedCategory('All');
    }, 3000);
  };

  const getWeekDays = () => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      days.push(addDays(currentWeek, i));
    }
    return days;
  };

  const renderProgressBar = () => {
    const steps: { key: BookingStep; label: string }[] = [
      { key: 'service', label: 'Service' },
      { key: 'staff', label: 'Staff' },
      { key: 'datetime', label: 'Date & Time' },
      { key: 'details', label: 'Your Info' },
      { key: 'confirmation', label: 'Confirm' }
    ];

    const currentIndex = steps.findIndex(s => s.key === currentStep);

    return (
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <React.Fragment key={step.key}>
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                  index <= currentIndex 
                    ? 'bg-primary text-white' 
                    : 'bg-gray-200 text-gray-400'
                }`}>
                  {index < currentIndex ? <Check className="w-5 h-5" /> : index + 1}
                </div>
                <span className={`mt-2 text-xs font-medium ${
                  index <= currentIndex ? 'text-primary' : 'text-gray-400'
                }`}>
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div className={`flex-1 h-1 mx-2 rounded transition-colors ${
                  index < currentIndex ? 'bg-primary' : 'bg-gray-200'
                }`} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  };

  const renderServiceSelection = () => (
    <div>
      <h2 className="text-2xl font-heading font-bold text-gray-900 mb-2">Select a Service</h2>
      <p className="text-gray-600 mb-6">Choose the service you'd like to book</p>

      {/* Category Filter */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition-colors ${
              selectedCategory === category
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredServices.map(service => (
          <Card
            key={service.id}
            className="p-4 hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-primary"
            onClick={() => handleServiceSelect(service)}
          >
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-semibold text-gray-900">{service.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{service.description}</p>
              </div>
            </div>
            <div className="flex items-center justify-between mt-4 pt-4 border-t">
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {service.duration} min
                </span>
                <span className="font-semibold text-primary text-lg">
                  ${service.price}
                </span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderStaffSelection = () => (
    <div>
      <button
        onClick={() => setCurrentStep('service')}
        className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
      >
        <ChevronLeft className="w-4 h-4" />
        Back to services
      </button>

      <h2 className="text-2xl font-heading font-bold text-gray-900 mb-2">Select Staff Member</h2>
      <p className="text-gray-600 mb-6">Choose your preferred staff member</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {availableStaff.map(staff => (
          <Card
            key={staff.id}
            className="p-4 hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-primary"
            onClick={() => handleStaffSelect(staff)}
          >
            <div className="flex items-start gap-4">
              <img
                src={staff.avatar}
                alt={staff.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{staff.name}</h3>
                <p className="text-sm text-gray-500">{staff.role}</p>
                <div className="flex items-center gap-1 mt-2">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{staff.rating}</span>
                  <span className="text-sm text-gray-500">({staff.totalAppointments} bookings)</span>
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {staff.specialties.slice(0, 3).map((specialty, idx) => (
                    <span key={idx} className="text-xs bg-gray-100 px-2 py-1 rounded">
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderDateTimeSelection = () => (
    <div>
      <button
        onClick={() => setCurrentStep('staff')}
        className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
      >
        <ChevronLeft className="w-4 h-4" />
        Back to staff
      </button>

      <h2 className="text-2xl font-heading font-bold text-gray-900 mb-2">Select Date & Time</h2>
      <p className="text-gray-600 mb-6">Choose your preferred date and time</p>

      {/* Week Navigation */}
      <div className="flex items-center justify-between mb-4">
        <Button
          variant="outline"
          onClick={() => setCurrentWeek(addWeeks(currentWeek, -1))}
        >
          <ChevronLeft className="w-4 h-4" />
        </Button>
        <span className="font-medium">
          {format(currentWeek, 'MMM d')} - {format(addDays(currentWeek, 6), 'MMM d, yyyy')}
        </span>
        <Button
          variant="outline"
          onClick={() => setCurrentWeek(addWeeks(currentWeek, 1))}
        >
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>

      {/* Days of Week */}
      <div className="grid grid-cols-7 gap-2 mb-6">
        {getWeekDays().map(day => {
          const isSelected = isSameDay(day, selectedDate);
          const isToday = isSameDay(day, new Date());
          const isPast = day < new Date() && !isToday;

          return (
            <button
              key={day.toISOString()}
              onClick={() => !isPast && setSelectedDate(day)}
              disabled={isPast}
              className={`p-3 rounded-lg text-center transition-colors ${
                isSelected
                  ? 'bg-primary text-white'
                  : isPast
                  ? 'bg-gray-50 text-gray-300 cursor-not-allowed'
                  : 'bg-white border-2 border-gray-200 hover:border-primary'
              }`}
            >
              <div className="text-xs font-medium">{format(day, 'EEE')}</div>
              <div className="text-lg font-bold mt-1">{format(day, 'd')}</div>
              {isToday && <div className="text-xs mt-1">Today</div>}
            </button>
          );
        })}
      </div>

      {/* Time Slots */}
      {availableTimeSlots.length > 0 ? (
        <div>
          <h3 className="font-semibold mb-3">Available Times</h3>
          <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
            {availableTimeSlots.map(time => (
              <button
                key={time}
                onClick={() => handleDateTimeSelect(selectedDate, time)}
                className="p-3 rounded-lg border-2 border-gray-200 hover:border-primary hover:bg-primary hover:text-white transition-colors text-center font-medium"
              >
                {time}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          No available time slots for this date. Please select another date.
        </div>
      )}
    </div>
  );

  const renderDetailsForm = () => (
    <div>
      <button
        onClick={() => setCurrentStep('datetime')}
        className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
      >
        <ChevronLeft className="w-4 h-4" />
        Back to date & time
      </button>

      <h2 className="text-2xl font-heading font-bold text-gray-900 mb-2">Your Information</h2>
      <p className="text-gray-600 mb-6">Please provide your contact details</p>

      <form onSubmit={handleDetailsSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <User className="w-4 h-4 inline mr-2" />
            Full Name *
          </label>
          <Input
            type="text"
            value={bookingData.clientName || ''}
            onChange={(e) => setBookingData({ ...bookingData, clientName: e.target.value })}
            placeholder="Enter your full name"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Phone className="w-4 h-4 inline mr-2" />
            Phone Number *
          </label>
          <Input
            type="tel"
            value={bookingData.clientPhone || ''}
            onChange={(e) => setBookingData({ ...bookingData, clientPhone: e.target.value })}
            placeholder="+1 (234) 567-8900"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Mail className="w-4 h-4 inline mr-2" />
            Email Address (Optional)
          </label>
          <Input
            type="email"
            value={bookingData.clientEmail || ''}
            onChange={(e) => setBookingData({ ...bookingData, clientEmail: e.target.value })}
            placeholder="your.email@example.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <MessageSquare className="w-4 h-4 inline mr-2" />
            Notes (Optional)
          </label>
          <textarea
            value={bookingData.notes || ''}
            onChange={(e) => setBookingData({ ...bookingData, notes: e.target.value })}
            placeholder="Any special requests or notes..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            rows={4}
          />
        </div>

        <Button type="submit" className="w-full">
          Review Booking
        </Button>
      </form>
    </div>
  );

  const renderConfirmation = () => (
    <div>
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Check className="w-8 h-8 text-green-600" />
        </div>
        <h2 className="text-2xl font-heading font-bold text-gray-900 mb-2">Confirm Your Booking</h2>
        <p className="text-gray-600">Please review your booking details</p>
      </div>

      <Card className="p-6 mb-6">
        <div className="space-y-4">
          {/* Business Info */}
          <div className="pb-4 border-b">
            <h3 className="font-semibold text-gray-900 mb-2">{business.name}</h3>
            <p className="text-sm text-gray-600 flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              {business.address}
            </p>
            <p className="text-sm text-gray-600 flex items-center gap-2 mt-1">
              <Phone className="w-4 h-4" />
              {business.phone}
            </p>
          </div>

          {/* Service */}
          <div>
            <p className="text-sm text-gray-500">Service</p>
            <p className="font-semibold text-gray-900">{bookingData.service?.name}</p>
            <p className="text-sm text-gray-600">{bookingData.service?.duration} minutes • ${bookingData.service?.price}</p>
          </div>

          {/* Staff */}
          <div>
            <p className="text-sm text-gray-500">Staff Member</p>
            <div className="flex items-center gap-3 mt-1">
              <img
                src={bookingData.staff?.avatar}
                alt={bookingData.staff?.name}
                className="w-10 h-10 rounded-full"
              />
              <div>
                <p className="font-semibold text-gray-900">{bookingData.staff?.name}</p>
                <p className="text-sm text-gray-600">{bookingData.staff?.role}</p>
              </div>
            </div>
          </div>

          {/* Date & Time */}
          <div>
            <p className="text-sm text-gray-500">Date & Time</p>
            <p className="font-semibold text-gray-900">
              {bookingData.date && format(bookingData.date, 'EEEE, MMMM d, yyyy')}
            </p>
            <p className="text-sm text-gray-600">at {bookingData.time}</p>
          </div>

          {/* Client Info */}
          <div className="pt-4 border-t">
            <p className="text-sm text-gray-500 mb-2">Your Information</p>
            <p className="text-gray-900">{bookingData.clientName}</p>
            <p className="text-sm text-gray-600">{bookingData.clientPhone}</p>
            {bookingData.clientEmail && (
              <p className="text-sm text-gray-600">{bookingData.clientEmail}</p>
            )}
            {bookingData.notes && (
              <div className="mt-2">
                <p className="text-sm text-gray-500">Notes:</p>
                <p className="text-sm text-gray-600">{bookingData.notes}</p>
              </div>
            )}
          </div>
        </div>
      </Card>

      <div className="flex gap-3">
        <Button
          variant="outline"
          onClick={() => setCurrentStep('details')}
          className="flex-1"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <Button
          onClick={handleConfirmBooking}
          className="flex-1"
        >
          Confirm Booking
        </Button>
      </div>

      <p className="text-xs text-center text-gray-500 mt-4">
        By confirming, you agree to receive booking confirmations via WhatsApp
      </p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-2">
            {business.name}
          </h1>
          <p className="text-gray-600">Book your appointment online</p>
        </div>

        {/* Main Booking Card */}
        <Card className="p-6 md:p-8">
          {renderProgressBar()}

          {currentStep === 'service' && renderServiceSelection()}
          {currentStep === 'staff' && renderStaffSelection()}
          {currentStep === 'datetime' && renderDateTimeSelection()}
          {currentStep === 'details' && renderDetailsForm()}
          {currentStep === 'confirmation' && renderConfirmation()}
        </Card>

        {/* Footer */}
        <div className="text-center mt-6 text-sm text-gray-600">
          <p>Powered by A21 Solutions • Need help? Contact us at {business.phone}</p>
        </div>
      </div>
    </div>
  );
};

export default BookingWidget;
