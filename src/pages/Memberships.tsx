import React, { useState } from 'react';
import { CreditCard, Plus, Edit, Trash2, Crown, Users, DollarSign, TrendingUp } from 'lucide-react';
import { Button, Card, Badge } from '../components/ui';

interface Membership {
  id: number;
  name: string;
  tier: 'basic' | 'premium' | 'vip';
  description: string;
  price: number;
  billingCycle: 'monthly' | 'quarterly' | 'yearly';
  benefits: string[];
  memberCount: number;
  revenue: number;
  discount: number;
  isActive: boolean;
}

const Memberships: React.FC = () => {
  const [memberships] = useState<Membership[]>([
    {
      id: 1,
      name: 'Basic Member',
      tier: 'basic',
      description: 'Perfect for occasional visits',
      price: 29,
      billingCycle: 'monthly',
      benefits: [
        '10% off all services',
        'Priority booking',
        'Birthday month special',
        'Monthly newsletter'
      ],
      memberCount: 85,
      revenue: 2465,
      discount: 10,
      isActive: true
    },
    {
      id: 2,
      name: 'Premium Member',
      tier: 'premium',
      description: 'For regular beauty enthusiasts',
      price: 59,
      billingCycle: 'monthly',
      benefits: [
        '20% off all services',
        'Priority booking',
        '1 free basic service/month',
        'Birthday month 30% off',
        'Exclusive member events',
        'Free product samples'
      ],
      memberCount: 45,
      revenue: 2655,
      discount: 20,
      isActive: true
    },
    {
      id: 3,
      name: 'VIP Elite',
      tier: 'vip',
      description: 'Ultimate luxury experience',
      price: 99,
      billingCycle: 'monthly',
      benefits: [
        '30% off all services',
        'First priority booking',
        '2 free premium services/month',
        'Birthday month 50% off',
        'Exclusive VIP events',
        'Personal beauty consultant',
        'Free products monthly',
        'Complimentary beverages'
      ],
      memberCount: 22,
      revenue: 2178,
      discount: 30,
      isActive: true
    },
    {
      id: 4,
      name: 'Quarterly Basic',
      tier: 'basic',
      description: 'Save with quarterly commitment',
      price: 79,
      billingCycle: 'quarterly',
      benefits: [
        '10% off all services',
        'Priority booking',
        'Quarterly gift voucher $20',
        'Birthday special'
      ],
      memberCount: 32,
      revenue: 2528,
      discount: 10,
      isActive: true
    },
    {
      id: 5,
      name: 'Annual Premium',
      tier: 'premium',
      description: 'Best value for committed members',
      price: 599,
      billingCycle: 'yearly',
      benefits: [
        '25% off all services',
        'Priority booking',
        '12 free services/year',
        'Birthday month 40% off',
        'Exclusive events',
        'Free annual makeover'
      ],
      memberCount: 18,
      revenue: 10782,
      discount: 25,
      isActive: true
    }
  ]);

  const getTierColor = (tier: string) => {
    const colors: Record<string, string> = {
      'basic': 'from-gray-500 to-gray-600',
      'premium': 'from-purple-500 to-pink-500',
      'vip': 'from-yellow-500 to-orange-500'
    };
    return colors[tier] || 'from-gray-500 to-gray-600';
  };

  const getTierIcon = (tier: string) => {
    if (tier === 'vip') return <Crown className="w-6 h-6" />;
    if (tier === 'premium') return <CreditCard className="w-6 h-6" />;
    return <Users className="w-6 h-6" />;
  };

  const totalMembers = memberships.reduce((sum, m) => sum + m.memberCount, 0);
  const totalRevenue = memberships.reduce((sum, m) => sum + m.revenue, 0);
  const avgRevenuePerMember = totalRevenue / totalMembers;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-gray-900">Memberships</h1>
          <p className="text-gray-600 mt-1">Manage subscription tiers and benefits</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>
          Create Membership
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-primary-50 to-primary-100 border-primary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-primary-700 font-medium mb-1">Total Members</p>
              <p className="text-3xl font-bold text-primary-900">{totalMembers}</p>
              <p className="text-xs text-primary-600 mt-1">Active subscriptions</p>
            </div>
            <div className="w-12 h-12 bg-primary-500 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-700 font-medium mb-1">Monthly Revenue</p>
              <p className="text-3xl font-bold text-green-900">${totalRevenue.toLocaleString()}</p>
              <p className="text-xs text-green-600 mt-1">From memberships</p>
            </div>
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-yellow-700 font-medium mb-1">Avg per Member</p>
              <p className="text-3xl font-bold text-yellow-900">${avgRevenuePerMember.toFixed(0)}</p>
              <p className="text-xs text-yellow-600 mt-1">Monthly value</p>
            </div>
            <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-purple-700 font-medium mb-1">VIP Members</p>
              <p className="text-3xl font-bold text-purple-900">
                {memberships.filter(m => m.tier === 'vip').reduce((sum, m) => sum + m.memberCount, 0)}
              </p>
              <p className="text-xs text-purple-600 mt-1">Premium tier</p>
            </div>
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
              <Crown className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>
      </div>

      {/* Membership Tiers */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {memberships.map((membership) => (
          <Card
            key={membership.id}
            className="relative overflow-hidden"
            hover
          >
            {/* Tier Gradient Bar */}
            <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${getTierColor(membership.tier)}`}></div>

            <div className="pt-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 bg-gradient-to-br ${getTierColor(membership.tier)} rounded-lg flex items-center justify-center text-white shadow-lg`}>
                    {getTierIcon(membership.tier)}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">{membership.name}</h3>
                    <Badge variant={membership.tier === 'vip' ? 'warning' : membership.tier === 'premium' ? 'info' : 'default'}>
                      {membership.tier.toUpperCase()}
                    </Badge>
                  </div>
                </div>
              </div>

              <p className="text-sm text-gray-600 mb-4">{membership.description}</p>

              {/* Pricing */}
              <div className="mb-4 pb-4 border-b border-gray-200">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-gray-900">${membership.price}</span>
                  <span className="text-gray-600">/ {membership.billingCycle}</span>
                </div>
                <p className="text-sm text-primary-600 font-medium mt-1">
                  {membership.discount}% off all services
                </p>
              </div>

              {/* Benefits */}
              <div className="mb-4">
                <p className="text-xs font-semibold text-gray-700 mb-2">Benefits:</p>
                <div className="space-y-2">
                  {membership.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start gap-2 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5 flex-shrink-0"></div>
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-xs text-gray-600">Members</p>
                  <p className="text-lg font-semibold text-gray-900">{membership.memberCount}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-600">Revenue</p>
                  <p className="text-lg font-semibold text-gray-900">${membership.revenue}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="flex-1" leftIcon={<Edit className="w-4 h-4" />}>
                  Edit
                </Button>
                <Button variant="outline" size="sm" className="flex-1" leftIcon={<Trash2 className="w-4 h-4" />}>
                  Delete
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Member Activity */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Member Activity</h2>
        <div className="space-y-3">
          {[
            { name: 'Sarah Williams', action: 'Upgraded to VIP Elite', time: '2 hours ago', type: 'upgrade' },
            { name: 'Mike Johnson', action: 'Renewed Premium membership', time: '5 hours ago', type: 'renewal' },
            { name: 'Emma Davis', action: 'New Basic Member signup', time: '1 day ago', type: 'new' },
            { name: 'Alex Chen', action: 'Cancelled membership', time: '2 days ago', type: 'cancel' }
          ].map((activity, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className={`
                  w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold
                  ${activity.type === 'upgrade' ? 'bg-gradient-to-r from-yellow-500 to-orange-500' : ''}
                  ${activity.type === 'renewal' ? 'bg-gradient-to-r from-green-500 to-emerald-500' : ''}
                  ${activity.type === 'new' ? 'bg-gradient-to-r from-blue-500 to-cyan-500' : ''}
                  ${activity.type === 'cancel' ? 'bg-gradient-to-r from-red-500 to-pink-500' : ''}
                `}>
                  {activity.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="font-medium text-gray-900">{activity.name}</p>
                  <p className="text-sm text-gray-600">{activity.action}</p>
                </div>
              </div>
              <span className="text-sm text-gray-500">{activity.time}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default Memberships;
