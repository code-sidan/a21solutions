import React from 'react';
import { TrendingUp, DollarSign, Users, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { Card, StatCard } from '../components/ui';
import { mockReportData } from '../data/mockAnalytics';
import { useAppointments } from '../context/AppointmentContext';
import { useClients } from '../context/ClientContext';

const Reports: React.FC = () => {
  const { appointments } = useAppointments();
  const { clients } = useClients();

  const thisMonth = appointments.filter(a => {
    const date = new Date(a.date);
    const now = new Date();
    return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
  });

  const completedThisMonth = thisMonth.filter(a => a.status === 'completed');
  const monthlyRevenue = completedThisMonth.reduce((sum, a) => sum + (a.price || 0), 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-heading font-bold text-gray-900">Reports & Analytics</h1>
        <p className="text-gray-600 mt-1">Business performance insights</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Revenue"
          value={`$${monthlyRevenue.toLocaleString()}`}
          icon={<DollarSign className="w-6 h-6" />}
          color="success"
        />
        <StatCard
          title="Total Clients"
          value={clients.length}
          icon={<Users className="w-6 h-6" />}
          color="primary"
        />
        <StatCard
          title="Total Appointments"
          value={thisMonth.length}
          icon={<Calendar className="w-6 h-6" />}
          color="secondary"
        />
        <StatCard
          title="Avg. Revenue/Appt"
          value={`$${completedThisMonth.length > 0 ? (monthlyRevenue / completedThisMonth.length).toFixed(0) : 0}`}
          icon={<TrendingUp className="w-6 h-6" />}
          color="warning"
        />
      </div>

      {/* Revenue Chart */}
      <Card>
        <h2 className="text-xl font-heading font-bold text-gray-900 mb-6">
          Revenue Trend (Last 30 Days)
        </h2>
        <div className="space-y-3">
          {mockReportData.revenueByDay?.map((day, index) => {
            const maxAmount = Math.max(...(mockReportData.revenueByDay?.map(d => d.amount) || [0]));
            const percentage = (day.amount / maxAmount) * 100;
            
            return (
              <div key={index}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-600">
                    {format(new Date(day.date), 'MMM d')}
                  </span>
                  <span className="text-sm font-semibold text-gray-900">
                    ${day.amount}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-primary-600 to-secondary-500 h-2 rounded-full transition-all"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Service Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-heading font-bold text-gray-900 mb-4">
            Top Services
          </h2>
          <div className="space-y-3">
            {mockReportData.topServices?.map((service, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 bg-primary-100 text-primary-600 rounded-full font-semibold text-sm">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-medium text-gray-900">{service.name}</p>
                    <p className="text-sm text-gray-600">{service.count} bookings</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">${service.revenue}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-heading font-bold text-gray-900 mb-4">
            Staff Performance
          </h2>
          <div className="space-y-3">
            {mockReportData.staffPerformance?.map((staff, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 bg-secondary-100 text-secondary-600 rounded-full font-semibold text-sm">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-medium text-gray-900">{staff.name}</p>
                    <p className="text-sm text-gray-600">{staff.appointments} appointments</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">${staff.revenue}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Peak Hours */}
      <Card>
        <h2 className="text-xl font-heading font-bold text-gray-900 mb-4">
          Peak Hours
        </h2>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
          {mockReportData.peakHours?.map((hour) => {
            const maxBookings = Math.max(...(mockReportData.peakHours?.map(h => h.bookings) || [0]));
            const percentage = (hour.bookings / maxBookings) * 100;
            
            return (
              <div key={hour.hour} className="text-center">
                <div className="flex items-end justify-center h-24 mb-2">
                  <div
                    className="w-full bg-gradient-to-t from-primary-600 to-primary-400 rounded-t transition-all"
                    style={{ height: `${percentage}%` }}
                  />
                </div>
                <p className="text-xs text-gray-600">{hour.hour}</p>
                <p className="text-xs font-semibold text-gray-900">{hour.bookings}</p>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};

export default Reports;
