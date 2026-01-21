import React, { useState } from 'react';
import { Mail, MessageSquare, Send, Users, TrendingUp, Calendar, Plus, Eye, Edit, Trash2 } from 'lucide-react';
import { Button, Card, StatCard, Badge, Input } from '../components/ui';

interface Campaign {
  id: number;
  name: string;
  type: 'email' | 'sms';
  status: 'draft' | 'scheduled' | 'sent';
  recipients: number;
  sent: number;
  opened: number;
  clicked: number;
  scheduledDate?: string;
}

const Marketing: React.FC = () => {
  const [campaigns] = useState<Campaign[]>([
    {
      id: 1,
      name: 'Summer Special Promotion',
      type: 'email',
      status: 'sent',
      recipients: 450,
      sent: 450,
      opened: 285,
      clicked: 127
    },
    {
      id: 2,
      name: 'New Service Launch - Balayage',
      type: 'sms',
      status: 'sent',
      recipients: 320,
      sent: 320,
      opened: 298,
      clicked: 89
    },
    {
      id: 3,
      name: 'Birthday Discount Reminders',
      type: 'email',
      status: 'scheduled',
      recipients: 85,
      sent: 0,
      opened: 0,
      clicked: 0,
      scheduledDate: '2025-01-05'
    },
    {
      id: 4,
      name: 'Inactive Client Re-engagement',
      type: 'email',
      status: 'draft',
      recipients: 0,
      sent: 0,
      opened: 0,
      clicked: 0
    }
  ]);

  const getStatusColor = (status: string) => {
    const colors: Record<string, 'success' | 'warning' | 'default'> = {
      'sent': 'success',
      'scheduled': 'warning',
      'draft': 'default'
    };
    return colors[status] || 'default';
  };

  const calculateOpenRate = (opened: number, sent: number) => {
    if (sent === 0) return '0%';
    return `${((opened / sent) * 100).toFixed(1)}%`;
  };

  const calculateClickRate = (clicked: number, opened: number) => {
    if (opened === 0) return '0%';
    return `${((clicked / opened) * 100).toFixed(1)}%`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-gray-900">Marketing</h1>
          <p className="text-gray-600 mt-1">Engage with your clients through campaigns</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>
          Create Campaign
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Campaigns"
          value="24"
          change={{ value: 3, isPositive: true, label: "this month" }}
          icon={<Send className="w-5 h-5" />}
        />
        <StatCard
          title="Total Reach"
          value="3,240"
          change={{ value: 0, isPositive: true, label: "Last 30 days" }}
          icon={<Users className="w-5 h-5" />}
        />
        <StatCard
          title="Avg. Open Rate"
          value="63.4%"
          change={{ value: 5.2, isPositive: true, label: "from last month" }}
          icon={<Eye className="w-5 h-5" />}
        />
        <StatCard
          title="Conversion Rate"
          value="28.7%"
          change={{ value: 2.1, isPositive: true, label: "from last month" }}
          icon={<TrendingUp className="w-5 h-5" />}
        />
      </div>

      {/* Quick Actions */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center gap-3 p-4 bg-gradient-to-r from-primary-50 to-primary-100 rounded-lg border-2 border-primary-200 hover:border-primary-300 transition-all group">
            <div className="flex items-center justify-center w-12 h-12 bg-primary-500 text-white rounded-lg group-hover:scale-110 transition-transform">
              <Mail className="w-6 h-6" />
            </div>
            <div className="text-left">
              <h3 className="font-semibold text-gray-900">Email Campaign</h3>
              <p className="text-sm text-gray-600">Send promotional emails</p>
            </div>
          </button>

          <button className="flex items-center gap-3 p-4 bg-gradient-to-r from-secondary-50 to-secondary-100 rounded-lg border-2 border-secondary-200 hover:border-secondary-300 transition-all group">
            <div className="flex items-center justify-center w-12 h-12 bg-secondary-500 text-white rounded-lg group-hover:scale-110 transition-transform">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div className="text-left">
              <h3 className="font-semibold text-gray-900">SMS Campaign</h3>
              <p className="text-sm text-gray-600">Send text messages</p>
            </div>
          </button>

          <button className="flex items-center gap-3 p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg border-2 border-purple-200 hover:border-purple-300 transition-all group">
            <div className="flex items-center justify-center w-12 h-12 bg-purple-500 text-white rounded-lg group-hover:scale-110 transition-transform">
              <Calendar className="w-6 h-6" />
            </div>
            <div className="text-left">
              <h3 className="font-semibold text-gray-900">Automated Campaign</h3>
              <p className="text-sm text-gray-600">Set up automation</p>
            </div>
          </button>
        </div>
      </Card>

      {/* Campaigns List */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Recent Campaigns</h2>
          <div className="flex items-center gap-2">
            <Input
              placeholder="Search campaigns..."
              className="w-64"
            />
          </div>
        </div>

        <div className="space-y-4">
          {campaigns.map((campaign) => (
            <div
              key={campaign.id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-4 flex-1">
                <div className={`
                  flex items-center justify-center w-12 h-12 rounded-lg
                  ${campaign.type === 'email' ? 'bg-primary-100 text-primary-600' : 'bg-secondary-100 text-secondary-600'}
                `}>
                  {campaign.type === 'email' ? <Mail className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-900">{campaign.name}</h3>
                    <Badge variant={getStatusColor(campaign.status)}>
                      {campaign.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>{campaign.recipients} recipients</span>
                    {campaign.status === 'sent' && (
                      <>
                        <span>•</span>
                        <span>Open Rate: {calculateOpenRate(campaign.opened, campaign.sent)}</span>
                        <span>•</span>
                        <span>Click Rate: {calculateClickRate(campaign.clicked, campaign.opened)}</span>
                      </>
                    )}
                    {campaign.scheduledDate && (
                      <>
                        <span>•</span>
                        <span>Scheduled: {campaign.scheduledDate}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {campaign.status === 'sent' && (
                  <Button variant="outline" size="sm" leftIcon={<Eye className="w-4 h-4" />}>
                    View
                  </Button>
                )}
                {campaign.status !== 'sent' && (
                  <Button variant="outline" size="sm" leftIcon={<Edit className="w-4 h-4" />}>
                    Edit
                  </Button>
                )}
                <Button variant="outline" size="sm" leftIcon={<Trash2 className="w-4 h-4" />}>
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Campaign Templates */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Campaign Templates</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { name: 'Welcome Series', desc: 'Greet new clients', icon: '👋' },
            { name: 'Birthday Rewards', desc: 'Celebrate birthdays', icon: '🎂' },
            { name: 'Re-engagement', desc: 'Win back inactive clients', icon: '🎯' },
            { name: 'Referral Program', desc: 'Encourage referrals', icon: '💝' },
            { name: 'Seasonal Promo', desc: 'Holiday specials', icon: '🎉' },
            { name: 'Review Request', desc: 'Ask for feedback', icon: '⭐' }
          ].map((template, index) => (
            <div
              key={index}
              className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-300 hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl">{template.icon}</span>
                <h3 className="font-semibold text-gray-900 group-hover:text-primary-600">
                  {template.name}
                </h3>
              </div>
              <p className="text-sm text-gray-600">{template.desc}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default Marketing;
