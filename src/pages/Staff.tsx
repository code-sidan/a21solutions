import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserCircle, Plus, Mail, Phone, Star, Scissors, Clock } from 'lucide-react';
import { useStaff } from '../context/StaffContext';
import { Button, Card, Badge, Avatar, EmptyState } from '../components/ui';

const Staff: React.FC = () => {
  const navigate = useNavigate();
  const { staff } = useStaff();
  const [roleFilter, setRoleFilter] = useState<string>('all');

  const filteredStaff = roleFilter === 'all' 
    ? staff 
    : staff.filter(s => s.role === roleFilter);

  const roleColors: Record<string, string> = {
    'Senior Stylist': 'bg-purple-100 text-purple-800',
    'Stylist': 'bg-blue-100 text-blue-800',
    'Nail Technician': 'bg-pink-100 text-pink-800',
    'Massage Therapist': 'bg-green-100 text-green-800',
    'Esthetician': 'bg-yellow-100 text-yellow-800',
    'Makeup Artist': 'bg-red-100 text-red-800'
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-gray-900">Staff</h1>
          <p className="text-gray-600 mt-1">{staff.length} team members</p>
        </div>
        <Button onClick={() => navigate('/dashboard/staff')} leftIcon={<Plus className="w-4 h-4" />}>
          Add Staff Member
        </Button>
      </div>

      {/* Role Filter */}
      <Card>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setRoleFilter('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              roleFilter === 'all' 
                ? 'bg-primary-100 text-primary-900' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All ({staff.length})
          </button>
          {['Senior Stylist', 'Stylist', 'Nail Technician', 'Massage Therapist', 'Esthetician', 'Makeup Artist'].map((role) => (
            <button
              key={role}
              onClick={() => setRoleFilter(role)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                roleFilter === role 
                  ? 'bg-primary-100 text-primary-900' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {role} ({staff.filter(s => s.role === role).length})
            </button>
          ))}
        </div>
      </Card>

      {/* Staff Grid */}
      {filteredStaff.length === 0 ? (
        <Card>
          <EmptyState
            icon={<UserCircle className="w-12 h-12" />}
            title="No staff members found"
            description="Add team members to start managing your staff"
            action={<Button onClick={() => navigate('/dashboard/staff')}>Add Staff Member</Button>}
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStaff.map((member) => (
            <Card
              key={member.id}
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => navigate(`/dashboard/staff/${member.id}`)}
            >
              <div className="text-center">
                <Avatar alt={member.name} size="xl" className="mx-auto" />
                <h3 className="mt-4 text-xl font-semibold text-gray-900">{member.name}</h3>
                <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium ${roleColors[member.role] || 'bg-gray-100 text-gray-800'}`}>
                  {member.role}
                </span>
              </div>

              <div className="mt-4 space-y-2 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span className="truncate">{member.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>{member.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-yellow-500" />
                  <span className="font-semibold">{member.rating?.toFixed(1) || 'N/A'}</span>
                  <span className="text-gray-500">({member.reviewCount || 0} reviews)</span>
                </div>
              </div>

              {member.specialties && member.specialties.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs font-medium text-gray-500 mb-2">Specialties</p>
                  <div className="flex flex-wrap gap-1">
                    {member.specialties.slice(0, 3).map((specialty, i) => (
                      <Badge key={i} variant="info" size="sm">{specialty}</Badge>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-4 pt-4 border-t border-gray-200 grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="flex items-center justify-center gap-1 text-gray-600">
                    <Scissors className="w-4 h-4" />
                  </div>
                  <p className="mt-1 text-lg font-semibold text-gray-900">{member.services?.length || 0}</p>
                  <p className="text-xs text-gray-600">Services</p>
                </div>
                <div>
                  <div className="flex items-center justify-center gap-1 text-gray-600">
                    <Clock className="w-4 h-4" />
                  </div>
                  <p className="mt-1 text-lg font-semibold text-gray-900">
                    {Object.values(member.workingHours || {}).filter((day: any) => day?.isOpen).length}/7
                  </p>
                  <p className="text-xs text-gray-600">Days/week</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Staff;
