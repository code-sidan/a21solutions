import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Search, Plus, Mail, Phone, Calendar, DollarSign } from 'lucide-react';
import { format } from 'date-fns';
import { useClients } from '../context/ClientContext';
import { Button, Card, Badge, Input, Avatar, EmptyState } from '../components/ui';

const Clients: React.FC = () => {
  const navigate = useNavigate();
  const { clients, searchClients } = useClients();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredClients = searchTerm ? searchClients(searchTerm) : clients;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-gray-900">Clients</h1>
          <p className="text-gray-600 mt-1">{clients.length} total clients</p>
        </div>
        <Button onClick={() => navigate('/dashboard/clients')} leftIcon={<Plus className="w-4 h-4" />}>
          Add Client
        </Button>
      </div>

      {/* Search */}
      <Card>
        <Input
          placeholder="Search by name, email, or phone..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card padding="md">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">{clients.length}</p>
            <p className="text-sm text-gray-600">Total Clients</p>
          </div>
        </Card>
        <Card padding="md">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">
              {clients.filter(c => c.totalVisits && c.totalVisits > 5).length}
            </p>
            <p className="text-sm text-gray-600">VIP Clients</p>
          </div>
        </Card>
        <Card padding="md">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">
              ${clients.reduce((sum, c) => sum + (c.totalSpent || 0), 0).toLocaleString()}
            </p>
            <p className="text-sm text-gray-600">Total Revenue</p>
          </div>
        </Card>
        <Card padding="md">
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600">
              {clients.filter(c => {
                if (!c.lastVisit) return false;
                const daysSince = Math.floor((Date.now() - new Date(c.lastVisit).getTime()) / (1000 * 60 * 60 * 24));
                return daysSince <= 30;
              }).length}
            </p>
            <p className="text-sm text-gray-600">Active (30d)</p>
          </div>
        </Card>
      </div>

      {/* Clients Grid */}
      {filteredClients.length === 0 ? (
        <Card>
          <EmptyState
            icon={<Users className="w-12 h-12" />}
            title="No clients found"
            description="Try adjusting your search or add a new client"
            action={<Button onClick={() => navigate('/dashboard/clients')}>Add Client</Button>}
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredClients.map((client) => (
            <Card
              key={client.id}
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => navigate(`/dashboard/clients/${client.id}`)}
            >
              <div className="flex items-start gap-4">
                <Avatar alt={client.name} size="lg" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 truncate">{client.name}</h3>
                  <div className="mt-2 space-y-1 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      <span className="truncate">{client.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      <span>{client.phone}</span>
                    </div>
                    {client.lastVisit && (
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>Last visit: {format(new Date(client.lastVisit), 'MMM d, yyyy')}</span>
                      </div>
                    )}
                  </div>
                  <div className="mt-3 flex items-center gap-4 text-sm">
                    <div>
                      <span className="font-semibold text-gray-900">{client.totalVisits || 0}</span>
                      <span className="text-gray-600"> visits</span>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900">${client.totalSpent || 0}</span>
                      <span className="text-gray-600"> spent</span>
                    </div>
                  </div>
                  {client.tags && client.tags.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1">
                      {client.tags.slice(0, 2).map((tag, i) => (
                        <Badge key={i} variant="default" size="sm">{tag}</Badge>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Clients;
