import React, { useState } from 'react';
import { CheckSquare, UserCheck, Clock, QrCode, Search, Phone } from 'lucide-react';
import { Button, Card, Avatar, Input, Badge } from '../components/ui';
import { format } from 'date-fns';

interface TodayAppointment {
  id: number;
  time: string;
  clientName: string;
  phone: string;
  service: string;
  staff: string;
  status: 'waiting' | 'checked-in' | 'in-service' | 'completed';
  checkInTime?: string;
}

const CheckIn: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [appointments] = useState<TodayAppointment[]>([
    {
      id: 1,
      time: '9:00 AM',
      clientName: 'Sarah Johnson',
      phone: '(555) 123-4567',
      service: 'Haircut & Style',
      staff: 'Emily Chen',
      status: 'completed',
      checkInTime: '8:55 AM'
    },
    {
      id: 2,
      time: '10:00 AM',
      clientName: 'Michael Brown',
      phone: '(555) 234-5678',
      service: 'Beard Trim',
      staff: 'David Martinez',
      status: 'in-service',
      checkInTime: '9:58 AM'
    },
    {
      id: 3,
      time: '10:30 AM',
      clientName: 'Emily Davis',
      phone: '(555) 345-6789',
      service: 'Gel Manicure',
      staff: 'Amanda White',
      status: 'checked-in',
      checkInTime: '10:25 AM'
    },
    {
      id: 4,
      time: '11:00 AM',
      clientName: 'Jessica Lee',
      phone: '(555) 456-7890',
      service: 'Hair Coloring',
      staff: 'Emily Chen',
      status: 'waiting'
    },
    {
      id: 5,
      time: '11:30 AM',
      clientName: 'David Chen',
      phone: '(555) 567-8901',
      service: 'Swedish Massage',
      staff: 'Rachel Kim',
      status: 'waiting'
    },
    {
      id: 6,
      time: '1:00 PM',
      clientName: 'Amanda White',
      phone: '(555) 678-9012',
      service: 'Classic Facial',
      staff: 'Lisa Brown',
      status: 'waiting'
    },
    {
      id: 7,
      time: '2:00 PM',
      clientName: 'Robert Taylor',
      phone: '(555) 789-0123',
      service: 'Men\'s Haircut',
      staff: 'Michael Rodriguez',
      status: 'waiting'
    },
    {
      id: 8,
      time: '2:30 PM',
      clientName: 'Michelle Garcia',
      phone: '(555) 890-1234',
      service: 'Balayage',
      staff: 'Emily Chen',
      status: 'waiting'
    }
  ]);

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: 'warning' | 'info' | 'success' | 'default'; label: string }> = {
      'waiting': { variant: 'warning', label: 'Waiting' },
      'checked-in': { variant: 'info', label: 'Checked In' },
      'in-service': { variant: 'default', label: 'In Service' },
      'completed': { variant: 'success', label: 'Completed' }
    };
    return variants[status] || { variant: 'default', label: status };
  };

  const waitingCount = appointments.filter(a => a.status === 'waiting').length;
  const checkedInCount = appointments.filter(a => a.status === 'checked-in').length;
  const inServiceCount = appointments.filter(a => a.status === 'in-service').length;
  const completedCount = appointments.filter(a => a.status === 'completed').length;

  const filteredAppointments = appointments.filter(apt =>
    apt.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    apt.phone.includes(searchQuery) ||
    apt.service.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-gray-900">Check-In System</h1>
          <p className="text-gray-600 mt-1">Manage client arrivals and appointments</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" leftIcon={<QrCode className="w-4 h-4" />}>
            QR Check-In
          </Button>
          <Button leftIcon={<UserCheck className="w-4 h-4" />}>
            Manual Check-In
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-yellow-700 font-medium mb-1">Waiting</p>
              <p className="text-3xl font-bold text-yellow-900">{waitingCount}</p>
              <p className="text-xs text-yellow-600 mt-1">Not checked in</p>
            </div>
            <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-700 font-medium mb-1">Checked In</p>
              <p className="text-3xl font-bold text-blue-900">{checkedInCount}</p>
              <p className="text-xs text-blue-600 mt-1">Ready for service</p>
            </div>
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
              <UserCheck className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-purple-700 font-medium mb-1">In Service</p>
              <p className="text-3xl font-bold text-purple-900">{inServiceCount}</p>
              <p className="text-xs text-purple-600 mt-1">Currently being served</p>
            </div>
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
              <CheckSquare className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-700 font-medium mb-1">Completed</p>
              <p className="text-3xl font-bold text-green-900">{completedCount}</p>
              <p className="text-xs text-green-600 mt-1">Today</p>
            </div>
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
              <CheckSquare className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <Input
          placeholder="Search by name, phone, or service..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          leftIcon={<Search className="w-4 h-4" />}
        />
      </Card>

      {/* Today's Appointments */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">
            Today's Appointments - {format(new Date(), 'MMMM d, yyyy')}
          </h2>
          <Badge variant="info">{appointments.length} appointments</Badge>
        </div>

        <div className="space-y-3">
          {filteredAppointments.map((apt) => {
            const statusInfo = getStatusBadge(apt.status);
            return (
              <div
                key={apt.id}
                className={`
                  p-4 rounded-lg border-2 transition-all
                  ${apt.status === 'waiting' ? 'bg-yellow-50 border-yellow-200' : ''}
                  ${apt.status === 'checked-in' ? 'bg-blue-50 border-blue-200' : ''}
                  ${apt.status === 'in-service' ? 'bg-purple-50 border-purple-200' : ''}
                  ${apt.status === 'completed' ? 'bg-gray-50 border-gray-200' : ''}
                `}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    {/* Time */}
                    <div className="text-center min-w-[80px]">
                      <div className="text-lg font-bold text-gray-900">{apt.time}</div>
                      {apt.checkInTime && (
                        <div className="text-xs text-gray-600">
                          Check-in: {apt.checkInTime}
                        </div>
                      )}
                    </div>

                    {/* Client Info */}
                    <Avatar alt={apt.clientName} size="lg" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900 text-lg">{apt.clientName}</h3>
                        <Badge variant={statusInfo.variant}>
                          {statusInfo.label}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Phone className="w-4 h-4" />
                          <span>{apt.phone}</span>
                        </div>
                        <span>•</span>
                        <span className="font-medium">{apt.service}</span>
                        <span>•</span>
                        <span>with {apt.staff}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    {apt.status === 'waiting' && (
                      <Button variant="primary" size="sm" leftIcon={<UserCheck className="w-4 h-4" />}>
                        Check In
                      </Button>
                    )}
                    {apt.status === 'checked-in' && (
                      <Button variant="primary" size="sm" leftIcon={<CheckSquare className="w-4 h-4" />}>
                        Start Service
                      </Button>
                    )}
                    {apt.status === 'in-service' && (
                      <Button variant="primary" size="sm" leftIcon={<CheckSquare className="w-4 h-4" />}>
                        Complete
                      </Button>
                    )}
                    {apt.status === 'completed' && (
                      <Badge variant="success">✓ Done</Badge>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card hover className="cursor-pointer bg-gradient-to-br from-primary-50 to-primary-100 border-primary-200">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <QrCode className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">QR Code Check-In</h3>
            <p className="text-sm text-gray-600">Let clients scan to check in automatically</p>
          </div>
        </Card>

        <Card hover className="cursor-pointer bg-gradient-to-br from-secondary-50 to-secondary-100 border-secondary-200">
          <div className="text-center">
            <div className="w-16 h-16 bg-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Phone Check-In</h3>
            <p className="text-sm text-gray-600">Check in clients by phone number</p>
          </div>
        </Card>

        <Card hover className="cursor-pointer bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <UserCheck className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Walk-In Check-In</h3>
            <p className="text-sm text-gray-600">Register walk-in clients quickly</p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default CheckIn;
