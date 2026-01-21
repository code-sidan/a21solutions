import React, { useState } from 'react';
import { Clock, Plus, Phone, Mail, CheckCircle, XCircle, UserPlus } from 'lucide-react';
import { Button, Card, Badge, Avatar, Input } from '../components/ui';
import { format } from 'date-fns';

interface WaitlistEntry {
  id: number;
  clientName: string;
  phone: string;
  email: string;
  service: string;
  preferredDate?: string;
  preferredTime?: string;
  addedDate: string;
  status: 'waiting' | 'contacted' | 'booked' | 'cancelled';
  notes?: string;
  priority: 'high' | 'medium' | 'low';
}

const Waitlist: React.FC = () => {
  const [entries] = useState<WaitlistEntry[]>([
    {
      id: 1,
      clientName: 'Jennifer Martinez',
      phone: '(555) 123-4567',
      email: 'jennifer.m@email.com',
      service: 'Balayage',
      preferredDate: '2025-01-08',
      preferredTime: '2:00 PM',
      addedDate: '2025-01-02',
      status: 'waiting',
      priority: 'high',
      notes: 'Prefers Emily Chen as stylist'
    },
    {
      id: 2,
      clientName: 'Michael Thompson',
      phone: '(555) 987-6543',
      email: 'mike.t@email.com',
      service: 'Men\'s Haircut',
      preferredDate: '2025-01-05',
      addedDate: '2025-01-01',
      status: 'contacted',
      priority: 'medium',
      notes: 'Flexible with timing'
    },
    {
      id: 3,
      clientName: 'Sarah Lee',
      phone: '(555) 456-7890',
      email: 'sarah.lee@email.com',
      service: 'Classic Facial',
      preferredDate: '2025-01-10',
      preferredTime: '10:00 AM',
      addedDate: '2024-12-28',
      status: 'waiting',
      priority: 'high'
    },
    {
      id: 4,
      clientName: 'David Chen',
      phone: '(555) 234-5678',
      email: 'david.c@email.com',
      service: 'Swedish Massage',
      addedDate: '2024-12-30',
      status: 'waiting',
      priority: 'low',
      notes: 'Evening appointments only'
    }
  ]);

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'warning' | 'info' | 'success' | 'error'> = {
      'waiting': 'warning',
      'contacted': 'info',
      'booked': 'success',
      'cancelled': 'error'
    };
    return variants[status] || 'default';
  };

  const getPriorityColor = (priority: string) => {
    const colors: Record<string, string> = {
      'high': 'bg-red-100 text-red-700 border-red-200',
      'medium': 'bg-yellow-100 text-yellow-700 border-yellow-200',
      'low': 'bg-green-100 text-green-700 border-green-200'
    };
    return colors[priority] || 'bg-gray-100 text-gray-700 border-gray-200';
  };

  const waitingCount = entries.filter(e => e.status === 'waiting').length;
  const contactedCount = entries.filter(e => e.status === 'contacted').length;
  const highPriorityCount = entries.filter(e => e.priority === 'high' && e.status === 'waiting').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-gray-900">Waitlist</h1>
          <p className="text-gray-600 mt-1">Manage clients waiting for appointments</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>
          Add to Waitlist
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-primary-50 to-primary-100 border-primary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-primary-700 font-medium mb-1">Waiting</p>
              <p className="text-3xl font-bold text-primary-900">{waitingCount}</p>
            </div>
            <div className="w-12 h-12 bg-primary-500 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-700 font-medium mb-1">Contacted</p>
              <p className="text-3xl font-bold text-blue-900">{contactedCount}</p>
            </div>
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
              <Phone className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-red-700 font-medium mb-1">High Priority</p>
              <p className="text-3xl font-bold text-red-900">{highPriorityCount}</p>
            </div>
            <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center">
              <UserPlus className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-700 font-medium mb-1">Total Entries</p>
              <p className="text-3xl font-bold text-green-900">{entries.length}</p>
            </div>
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex items-center gap-4">
          <Input placeholder="Search by name, phone, or service..." className="flex-1" />
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
            <option>All Status</option>
            <option>Waiting</option>
            <option>Contacted</option>
            <option>Booked</option>
            <option>Cancelled</option>
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
            <option>All Priorities</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>
      </Card>

      {/* Waitlist Entries */}
      <Card>
        <div className="space-y-4">
          {entries.map((entry) => (
            <div
              key={entry.id}
              className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors border-l-4"
              style={{
                borderLeftColor: entry.priority === 'high' ? '#ef4444' : entry.priority === 'medium' ? '#f59e0b' : '#10b981'
              }}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <Avatar alt={entry.clientName} size="md" />

                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-gray-900">{entry.clientName}</h3>
                      <Badge variant={getStatusBadge(entry.status)}>
                        {entry.status}
                      </Badge>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${getPriorityColor(entry.priority)}`}>
                        {entry.priority} priority
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-2">
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        <span>{entry.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        <span>{entry.email}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="font-medium">Service: {entry.service}</span>
                      {entry.preferredDate && (
                        <>
                          <span>•</span>
                          <span>Preferred: {entry.preferredDate} {entry.preferredTime}</span>
                        </>
                      )}
                      <span>•</span>
                      <span>Added: {format(new Date(entry.addedDate), 'MMM d, yyyy')}</span>
                    </div>

                    {entry.notes && (
                      <div className="mt-2 p-2 bg-yellow-50 border border-yellow-200 rounded text-sm text-gray-700">
                        <strong>Note:</strong> {entry.notes}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {entry.status === 'waiting' && (
                    <>
                      <Button variant="outline" size="sm" leftIcon={<Phone className="w-4 h-4" />}>
                        Contact
                      </Button>
                      <Button variant="primary" size="sm" leftIcon={<CheckCircle className="w-4 h-4" />}>
                        Book
                      </Button>
                    </>
                  )}
                  {entry.status === 'contacted' && (
                    <Button variant="primary" size="sm" leftIcon={<CheckCircle className="w-4 h-4" />}>
                      Book
                    </Button>
                  )}
                  <Button variant="outline" size="sm" leftIcon={<XCircle className="w-4 h-4" />}>
                    Remove
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default Waitlist;
