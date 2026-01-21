import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Filter, Grid, List } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, startOfWeek, endOfWeek } from 'date-fns';
import { useAppointments } from '../context/AppointmentContext';
import { Button, Card, Badge, Avatar } from '../components/ui';
import { Appointment } from '../types';

const Calendar: React.FC = () => {
  const { appointments } = useAppointments();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<'month' | 'week' | 'day'>('month');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);
  const calendarDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  const getAppointmentsForDate = (date: Date): Appointment[] => {
    return appointments.filter(apt => isSameDay(new Date(apt.date), date));
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      'confirmed': 'bg-green-100 text-green-700 border-green-200',
      'pending': 'bg-yellow-100 text-yellow-700 border-yellow-200',
      'completed': 'bg-blue-100 text-blue-700 border-blue-200',
      'cancelled': 'bg-red-100 text-red-700 border-red-200',
      'no-show': 'bg-gray-100 text-gray-700 border-gray-200'
    };
    return colors[status] || 'bg-gray-100 text-gray-700 border-gray-200';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-gray-900">Calendar</h1>
          <p className="text-gray-600 mt-1">Manage your appointments schedule</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>
          New Appointment
        </Button>
      </div>

      {/* Controls */}
      <Card>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentDate(subMonths(currentDate, 1))}
                leftIcon={<ChevronLeft className="w-4 h-4" />}
              >
              </Button>
              <h2 className="text-xl font-semibold text-gray-900 min-w-[200px] text-center">
                {format(currentDate, 'MMMM yyyy')}
              </h2>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentDate(addMonths(currentDate, 1))}
                leftIcon={<ChevronRight className="w-4 h-4" />}
              >
              </Button>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentDate(new Date())}
            >
              Today
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant={view === 'month' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setView('month')}
              leftIcon={<Grid className="w-4 h-4" />}
            >
              Month
            </Button>
            <Button
              variant={view === 'week' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setView('week')}
              leftIcon={<List className="w-4 h-4" />}
            >
              Week
            </Button>
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Filter className="w-4 h-4" />}
            >
              Filter
            </Button>
          </div>
        </div>
      </Card>

      {/* Calendar Grid */}
      <Card>
        {/* Weekday Headers */}
        <div className="grid grid-cols-7 gap-2 mb-4 pb-4 border-b border-gray-200">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-center text-sm font-semibold text-gray-600">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7 gap-2">
          {calendarDays.map((day, index) => {
            const dayAppointments = getAppointmentsForDate(day);
            const isCurrentMonth = isSameMonth(day, currentDate);
            const isToday = isSameDay(day, new Date());
            const isSelected = selectedDate && isSameDay(day, selectedDate);

            return (
              <div
                key={index}
                onClick={() => setSelectedDate(day)}
                className={`
                  min-h-[120px] p-2 rounded-lg border-2 cursor-pointer transition-all
                  ${isCurrentMonth ? 'bg-white' : 'bg-gray-50'}
                  ${isToday ? 'border-primary-500 bg-primary-50' : 'border-gray-200'}
                  ${isSelected ? 'ring-2 ring-primary-400 border-primary-500' : ''}
                  hover:border-primary-300 hover:shadow-md
                `}
              >
                <div className={`
                  text-sm font-semibold mb-2 text-center
                  ${isToday ? 'text-primary-700' : isCurrentMonth ? 'text-gray-900' : 'text-gray-400'}
                `}>
                  {format(day, 'd')}
                </div>

                <div className="space-y-1">
                  {dayAppointments.slice(0, 3).map((apt) => (
                    <div
                      key={apt.id}
                      className={`
                        text-xs p-1 rounded border truncate
                        ${getStatusColor(apt.status)}
                      `}
                      title={`${apt.startTime} - ${apt.clientName}`}
                    >
                      {apt.startTime} {apt.clientName}
                    </div>
                  ))}
                  {dayAppointments.length > 3 && (
                    <div className="text-xs text-gray-500 text-center font-medium">
                      +{dayAppointments.length - 3} more
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Selected Date Details */}
      {selectedDate && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Appointments for {format(selectedDate, 'MMMM d, yyyy')}
            </h3>
            <Badge variant="info">
              {getAppointmentsForDate(selectedDate).length} appointments
            </Badge>
          </div>

          <div className="space-y-3">
            {getAppointmentsForDate(selectedDate).length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No appointments scheduled for this day
              </div>
            ) : (
              getAppointmentsForDate(selectedDate).map((apt) => (
                <div
                  key={apt.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <div className="text-lg font-semibold text-gray-900">{apt.startTime}</div>
                      <div className="text-xs text-gray-500">{apt.duration} min</div>
                    </div>
                    <Avatar alt={apt.clientName} size="md" />
                    <div>
                      <h4 className="font-semibold text-gray-900">{apt.clientName}</h4>
                      <p className="text-sm text-gray-600">{apt.serviceName}</p>
                      <p className="text-xs text-gray-500">with {apt.staffName}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant={apt.status === 'confirmed' ? 'success' : 'warning'}>
                      {apt.status}
                    </Badge>
                    <div className="text-right">
                      <div className="font-semibold text-gray-900">${apt.price}</div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      )}
    </div>
  );
};

export default Calendar;
