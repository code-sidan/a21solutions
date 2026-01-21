import React from 'react';
import { Card } from './Card';
import { TrendingUp, TrendingDown } from 'lucide-react';

export interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  change?: {
    value: number;
    isPositive: boolean;
    label: string;
  };
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'blue' | 'green' | 'purple' | 'pink';
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  trend,
  change,
  color = 'primary'
}) => {
  const colorClasses = {
    primary: 'bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-primary',
    secondary: 'bg-gradient-to-br from-secondary-500 to-pink-500 text-white shadow-secondary',
    success: 'bg-gradient-to-br from-green-500 to-emerald-600 text-white',
    warning: 'bg-gradient-to-br from-yellow-500 to-amber-600 text-white',
    blue: 'bg-gradient-to-br from-blue-500 to-cyan-600 text-white',
    green: 'bg-gradient-to-br from-green-500 to-teal-600 text-white',
    purple: 'bg-gradient-to-br from-purple-500 to-violet-600 text-white',
    pink: 'bg-gradient-to-br from-pink-500 to-rose-600 text-white'
  };

  return (
    <Card hover className="relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-100/20 to-transparent rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
      <div className="relative">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">{title}</p>
            <p className="mt-3 text-3xl md:text-4xl font-bold font-heading text-gray-900 tracking-tight">{value}</p>
            {(trend || change) && (
              <div className="mt-3 flex items-center text-sm">
                {(trend?.isPositive || change?.isPositive) ? (
                  <div className="flex items-center px-2.5 py-1 bg-green-50 text-green-700 rounded-full ring-1 ring-green-200">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    <span className="font-semibold">{trend?.value || change?.value}%</span>
                  </div>
                ) : (
                  <div className="flex items-center px-2.5 py-1 bg-red-50 text-red-700 rounded-full ring-1 ring-red-200">
                    <TrendingDown className="h-4 w-4 mr-1" />
                    <span className="font-semibold">{trend?.value || change?.value}%</span>
                  </div>
                )}
                {change?.label && <span className="text-gray-600 ml-2 text-xs">{change.label}</span>}
              </div>
            )}
          </div>
          <div className={`p-4 rounded-2xl ${colorClasses[color]} transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
            <div className="w-8 h-8 flex items-center justify-center">
              {icon}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
