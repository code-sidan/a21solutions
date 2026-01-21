import React, { useState } from 'react';
import { Package, Plus, Edit, Trash2, DollarSign, Users, Tag } from 'lucide-react';
import { Button, Card, Badge } from '../components/ui';

interface ServicePackage {
  id: number;
  name: string;
  description: string;
  services: string[];
  originalPrice: number;
  discountedPrice: number;
  discount: number;
  validity: string;
  soldCount: number;
  isActive: boolean;
}

const Packages: React.FC = () => {
  const [packages] = useState<ServicePackage[]>([
    {
      id: 1,
      name: 'Ultimate Pampering Package',
      description: 'Complete relaxation experience with our premium services',
      services: ['Swedish Massage 60min', 'Classic Facial', 'Gel Manicure', 'Gel Pedicure'],
      originalPrice: 350,
      discountedPrice: 280,
      discount: 20,
      validity: '3 months',
      soldCount: 45,
      isActive: true
    },
    {
      id: 2,
      name: 'Hair Transformation Bundle',
      description: 'Complete hair makeover with color and styling',
      services: ['Hair Coloring - Full', 'Haircut & Style', 'Deep Conditioning Treatment'],
      originalPrice: 280,
      discountedPrice: 225,
      discount: 20,
      validity: '2 months',
      soldCount: 32,
      isActive: true
    },
    {
      id: 3,
      name: 'Bridal Beauty Package',
      description: 'Look stunning on your special day',
      services: ['Bridal Makeup', 'Hair Styling', 'Gel Manicure', 'Gel Pedicure', 'Classic Facial'],
      originalPrice: 520,
      discountedPrice: 399,
      discount: 23,
      validity: '1 month',
      soldCount: 18,
      isActive: true
    },
    {
      id: 4,
      name: 'Men\'s Grooming Essentials',
      description: 'Complete grooming package for the modern man',
      services: ['Men\'s Haircut', 'Beard Trim & Shape', 'Classic Facial'],
      originalPrice: 150,
      discountedPrice: 120,
      discount: 20,
      validity: '2 months',
      soldCount: 28,
      isActive: true
    },
    {
      id: 5,
      name: 'Nail Art Premium',
      description: 'Express yourself with stunning nail designs',
      services: ['Gel Manicure with Art', 'Gel Pedicure with Art', 'Nail Treatment'],
      originalPrice: 180,
      discountedPrice: 149,
      discount: 17,
      validity: '6 weeks',
      soldCount: 52,
      isActive: true
    },
    {
      id: 6,
      name: 'Wellness Retreat',
      description: 'Full day of relaxation and rejuvenation',
      services: ['Deep Tissue Massage 90min', 'Anti-Aging Facial', 'Body Scrub', 'Aromatherapy'],
      originalPrice: 450,
      discountedPrice: 349,
      discount: 22,
      validity: '4 months',
      soldCount: 15,
      isActive: false
    }
  ]);

  const totalRevenue = packages.reduce((sum, pkg) => sum + (pkg.discountedPrice * pkg.soldCount), 0);
  const activePackages = packages.filter(pkg => pkg.isActive).length;
  const totalSold = packages.reduce((sum, pkg) => sum + pkg.soldCount, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-gray-900">Packages</h1>
          <p className="text-gray-600 mt-1">Create and manage service bundles</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>
          Create Package
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-primary-50 to-primary-100 border-primary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-primary-700 font-medium mb-1">Active Packages</p>
              <p className="text-3xl font-bold text-primary-900">{activePackages}</p>
              <p className="text-xs text-primary-600 mt-1">Out of {packages.length} total</p>
            </div>
            <div className="w-12 h-12 bg-primary-500 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-700 font-medium mb-1">Total Sold</p>
              <p className="text-3xl font-bold text-green-900">{totalSold}</p>
              <p className="text-xs text-green-600 mt-1">All time</p>
            </div>
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-secondary-50 to-secondary-100 border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-secondary-700 font-medium mb-1">Total Revenue</p>
              <p className="text-3xl font-bold text-secondary-900">${totalRevenue.toLocaleString()}</p>
              <p className="text-xs text-secondary-600 mt-1">From packages</p>
            </div>
            <div className="w-12 h-12 bg-secondary-500 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>
      </div>

      {/* Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {packages.map((pkg) => (
          <Card
            key={pkg.id}
            className={`relative overflow-hidden ${!pkg.isActive ? 'opacity-60' : ''}`}
            hover
          >
            {/* Discount Badge */}
            <div className="absolute top-4 right-4">
              <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                {pkg.discount}% OFF
              </div>
            </div>

            {/* Status Badge */}
            {!pkg.isActive && (
              <div className="absolute top-4 left-4">
                <Badge variant="error">Inactive</Badge>
              </div>
            )}

            <div className="pt-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 text-lg">{pkg.name}</h3>
                  <p className="text-sm text-gray-600">{pkg.validity} validity</p>
                </div>
              </div>

              <p className="text-sm text-gray-600 mb-4">{pkg.description}</p>

              {/* Services List */}
              <div className="mb-4">
                <p className="text-xs font-semibold text-gray-700 mb-2">Includes:</p>
                <div className="space-y-1">
                  {pkg.services.map((service, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary-500"></div>
                      <span>{service}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pricing */}
              <div className="flex items-baseline gap-2 mb-4 pb-4 border-b border-gray-200">
                <span className="text-3xl font-bold text-gray-900">${pkg.discountedPrice}</span>
                <span className="text-lg text-gray-400 line-through">${pkg.originalPrice}</span>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between mb-4 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Users className="w-4 h-4" />
                  <span>{pkg.soldCount} sold</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Tag className="w-4 h-4" />
                  <span>Save ${pkg.originalPrice - pkg.discountedPrice}</span>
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

      {/* Popular Combinations */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">💡 Popular Service Combinations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { combo: 'Haircut + Color', popularity: 'High', suggested: '$180' },
            { combo: 'Manicure + Pedicure', popularity: 'Very High', suggested: '$110' },
            { combo: 'Facial + Massage', popularity: 'Medium', suggested: '$220' },
            { combo: 'Makeup + Hair Styling', popularity: 'High', suggested: '$160' }
          ].map((item, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">{item.combo}</p>
                <p className="text-sm text-gray-600">Popularity: {item.popularity}</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold text-gray-900">{item.suggested}</p>
                <Button variant="outline" size="sm">Create</Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default Packages;
