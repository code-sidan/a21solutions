import React from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { 
  Calendar, 
  DollarSign, 
  Users, 
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  Plus,
  ArrowRight
} from 'lucide-react';
import { useAppointments } from '../context/AppointmentContext';
import { useClients } from '../context/ClientContext';
import { 
  StatCard, 
  Card, 
  Button, 
  Badge, 
  StatusBadge,
  Avatar,
  EmptyState 
} from '../components/ui';
import { mockDashboardStats } from '../data/mockAnalytics';
import { Appointment } from '../types';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { getTodaysAppointments, getUpcomingAppointments } = useAppointments();
  const { clients } = useClients();

  const todaysAppointments = getTodaysAppointments();
  const upcomingAppointments = getUpcomingAppointments().slice(0, 5);

  // Calculate today's stats
  const completedToday = todaysAppointments.filter((a: Appointment) => a.status === 'completed').length;
  const confirmedToday = todaysAppointments.filter((a: Appointment) => a.status === 'confirmed').length;
  const cancelledToday = todaysAppointments.filter((a: Appointment) => a.status === 'cancelled').length;
  const todaysRevenue = todaysAppointments
    .filter((a: Appointment) => a.status === 'completed')
    .reduce((sum: number, a: Appointment) => sum + (a.price || 0), 0);

  // Get recent clients (last 7 days)
  const recentClients = clients.filter(c => {
    if (!c.lastVisit) return false;
    const lastVisit = new Date(c.lastVisit);
    const daysDiff = Math.floor((Date.now() - lastVisit.getTime()) / (1000 * 60 * 60 * 24));
    return daysDiff <= 7;
  });

  const getStatusIcon = (status: Appointment['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'cancelled':
      case 'no-show':
        return <XCircle className="w-4 h-4 text-red-600" />;
      case 'in-progress':
        return <Clock className="w-4 h-4 text-blue-600" />;
      default:
        return <Calendar className="w-4 h-4 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-primary-600 via-primary-500 to-secondary-500 rounded-2xl p-8 shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24 blur-2xl" />
        <div className="relative">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-white mb-2">
            Welcome back! 👋
          </h1>
          <p className="text-primary-100 text-lg">
            {format(new Date(), 'EEEE, MMMM d, yyyy')}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              onClick={() => navigate('/dashboard/appointments')}
              leftIcon={<Plus className="w-4 h-4" />}
              className="bg-white text-primary-600 hover:bg-primary-50"
            >
              New Appointment
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/dashboard/clients')}
              leftIcon={<Plus className="w-4 h-4" />}
              className="bg-white/10 backdrop-blur-sm border-2 border-white text-white hover:bg-white hover:text-primary-600"
            >
              Add Client
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/dashboard/calendar')}
              leftIcon={<Calendar className="w-4 h-4" />}
              className="bg-white/10 backdrop-blur-sm border-2 border-white text-white hover:bg-white hover:text-primary-600"
            >
              View Calendar
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="animate-slide-up" style={{ animationDelay: '100ms' }}>
          <StatCard
            title="Today's Appointments"
            value={todaysAppointments.length}
            icon={<Calendar className="w-8 h-8" />}
            trend={{ value: 12, isPositive: true }}
            color="primary"
          />
        </div>
        <div className="animate-slide-up" style={{ animationDelay: '200ms' }}>
          <StatCard
            title="Today's Revenue"
            value={`$${todaysRevenue.toLocaleString()}`}
            icon={<DollarSign className="w-8 h-8" />}
            trend={{ value: 8, isPositive: true }}
            color="success"
          />
        </div>
        <div className="animate-slide-up" style={{ animationDelay: '300ms' }}>
          <StatCard
            title="New Clients"
            value={recentClients.length}
            icon={<Users className="w-8 h-8" />}
            trend={{ value: 15, isPositive: true }}
            color="blue"
          />
        </div>
        <div className="animate-slide-up" style={{ animationDelay: '400ms' }}>
          <StatCard
            title="Completion Rate"
            value={`${Math.round((completedToday / Math.max(todaysAppointments.length, 1)) * 100)}%`}
            icon={<TrendingUp className="w-8 h-8" />}
            trend={{ value: 3, isPositive: true }}
            color="secondary"
          />
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Schedule */}
        <Card className="lg:col-span-2" hover>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-heading font-bold text-gray-900">
                Today's Schedule
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                {todaysAppointments.length} appointments scheduled
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/dashboard/appointments')}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              View All
            </Button>
          </div>

          {todaysAppointments.length === 0 ? (
            <EmptyState
              icon={<Calendar className="w-12 h-12" />}
              title="No appointments today"
              description="You have no appointments scheduled for today"
              action={
                <Button onClick={() => navigate('/dashboard/appointments')}>
                  Book Appointment
                </Button>
              }
            />
          ) : (
            <div className="space-y-3">
              {todaysAppointments.map((appointment: Appointment) => (
                <div
                  key={appointment.id}
                  onClick={() => navigate(`/appointments/${appointment.id}`)}
                  className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                >
                  <div className="flex-shrink-0">
                    {getStatusIcon(appointment.status)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-medium text-gray-900 truncate">
                        {appointment.clientName}
                      </p>
                      <StatusBadge status={appointment.status} />
                    </div>
                    <p className="text-sm text-gray-600">
                      {appointment.serviceName} • {appointment.staffName}
                    </p>
                  </div>
                  <div className="flex-shrink-0 text-right">
                    <p className="font-medium text-gray-900">
                      {appointment.startTime}
                    </p>
                    <p className="text-sm text-gray-600">
                      ${appointment.price}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-2xl font-bold text-gray-900">
                  {completedToday}
                </span>
              </div>
              <p className="text-sm text-gray-600">Completed</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <Clock className="w-4 h-4 text-blue-600" />
                <span className="text-2xl font-bold text-gray-900">
                  {confirmedToday}
                </span>
              </div>
              <p className="text-sm text-gray-600">Confirmed</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <XCircle className="w-4 h-4 text-red-600" />
                <span className="text-2xl font-bold text-gray-900">
                  {cancelledToday}
                </span>
              </div>
              <p className="text-sm text-gray-600">Cancelled</p>
            </div>
          </div>
        </Card>

        {/* Upcoming Appointments */}
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-heading font-bold text-gray-900">
              Upcoming
            </h2>
            <Badge>{upcomingAppointments.length}</Badge>
          </div>

          {upcomingAppointments.length === 0 ? (
            <EmptyState
              icon={<Calendar className="w-10 h-10" />}
              title="No upcoming appointments"
              description="All caught up!"
            />
          ) : (
            <div className="space-y-4">
              {upcomingAppointments.map((appointment: Appointment) => (
                <div
                  key={appointment.id}
                  onClick={() => navigate(`/appointments/${appointment.id}`)}
                  className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                >
                  <Avatar
                    name={appointment.clientName}
                    alt={appointment.clientName}
                    src={undefined}
                    size="sm"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 text-sm truncate">
                      {appointment.clientName}
                    </p>
                    <p className="text-xs text-gray-600 truncate">
                      {appointment.serviceName}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <p className="text-xs text-gray-500">
                        {format(new Date(appointment.date), 'MMM d')}
                      </p>
                      <span className="text-gray-400">•</span>
                      <p className="text-xs text-gray-500">
                        {appointment.startTime}
                      </p>
                    </div>
                  </div>
                  <StatusBadge status={appointment.status} size="sm" />
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Revenue Chart Placeholder */}
      <Card>
        <h2 className="text-xl font-heading font-bold text-gray-900 mb-6">
          Revenue Overview
        </h2>
        <div className="h-64 bg-gradient-to-br from-primary-50 to-secondary-50 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <TrendingUp className="w-12 h-12 text-primary-400 mx-auto mb-3" />
            <p className="text-gray-600">Revenue chart visualization</p>
            <p className="text-sm text-gray-500 mt-1">
              Chart library integration placeholder
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;
