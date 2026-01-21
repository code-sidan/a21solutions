import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Search, Filter, Plus, Clock, User, Scissors } from 'lucide-react';
import { format } from 'date-fns';
import { useAppointments } from '../context/AppointmentContext';
import { Button, Card, Badge, StatusBadge, Input, Select, EmptyState, Avatar } from '../components/ui';
import { Appointment } from '../types';

const Appointments: React.FC = () => {
  const navigate = useNavigate();
  const { appointments } = useAppointments();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<string>('all');

  // Filter appointments
  const filteredAppointments = appointments.filter(apt => {
    const matchesSearch = apt.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         apt.serviceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         apt.staffName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || apt.status === statusFilter;
    
    let matchesDate = true;
    const today = new Date().toISOString().split('T')[0];
    if (dateFilter === 'today') matchesDate = apt.date === today;
    if (dateFilter === 'upcoming') matchesDate = apt.date >= today;
    if (dateFilter === 'past') matchesDate = apt.date < today;
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-gray-900">Appointments</h1>
          <p className="text-gray-600 mt-1">Manage your salon appointments</p>
        </div>
        <Button onClick={() => navigate('/dashboard/appointments')} leftIcon={<Plus className="w-4 h-4" />}>
          New Appointment
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <Input
              placeholder="Search by client, service, or staff..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              leftIcon={<Search className="w-4 h-4 text-gray-400" />}
            />
          </div>
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={[
              { value: 'all', label: 'All Status' },
              { value: 'scheduled', label: 'Scheduled' },
              { value: 'confirmed', label: 'Confirmed' },
              { value: 'in-progress', label: 'In Progress' },
              { value: 'completed', label: 'Completed' },
              { value: 'cancelled', label: 'Cancelled' },
              { value: 'no-show', label: 'No Show' }
            ]}
          />
          <Select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            options={[
              { value: 'all', label: 'All Dates' },
              { value: 'today', label: 'Today' },
              { value: 'upcoming', label: 'Upcoming' },
              { value: 'past', label: 'Past' }
            ]}
          />
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card padding="md">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">{appointments.length}</p>
            <p className="text-sm text-gray-600">Total</p>
          </div>
        </Card>
        <Card padding="md">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">
              {appointments.filter(a => a.status === 'confirmed').length}
            </p>
            <p className="text-sm text-gray-600">Confirmed</p>
          </div>
        </Card>
        <Card padding="md">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">
              {appointments.filter(a => a.status === 'completed').length}
            </p>
            <p className="text-sm text-gray-600">Completed</p>
          </div>
        </Card>
        <Card padding="md">
          <div className="text-center">
            <p className="text-2xl font-bold text-red-600">
              {appointments.filter(a => a.status === 'cancelled').length}
            </p>
            <p className="text-sm text-gray-600">Cancelled</p>
          </div>
        </Card>
      </div>

      {/* Appointments List */}
      <Card>
        {filteredAppointments.length === 0 ? (
          <EmptyState
            icon={<Calendar className="w-12 h-12" />}
            title="No appointments found"
            description="Try adjusting your filters or create a new appointment"
            action={<Button onClick={() => navigate('/dashboard/appointments')}>Create Appointment</Button>}
          />
        ) : (
          <div className="space-y-3">
            {filteredAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                onClick={() => navigate(`/appointments/${appointment.id}`)}
              >
                <Avatar alt={appointment.clientName} size="md" />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-900">{appointment.clientName}</h3>
                    <StatusBadge status={appointment.status} />
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <Scissors className="w-4 h-4" />
                      {appointment.serviceName}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {appointment.staffName}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {format(new Date(appointment.date), 'MMM d, yyyy')} at {appointment.startTime}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-lg font-semibold text-gray-900">${appointment.price}</p>
                  <p className="text-sm text-gray-600">{appointment.duration} min</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

export default Appointments;
