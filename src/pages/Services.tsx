import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Scissors, Plus, Clock, DollarSign, Edit, Trash2 } from 'lucide-react';
import { useServices } from '../context/ServiceContext';
import { Button, Card, Badge, EmptyState, Tabs } from '../components/ui';
import { serviceCategories } from '../data/mockServices';

const Services: React.FC = () => {
  const navigate = useNavigate();
  const { services, getServicesByCategory } = useServices();
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const displayServices = activeCategory === 'All' 
    ? services 
    : getServicesByCategory(activeCategory);

  const categoryIcons: Record<string, string> = {
    'Hair Services': '💇',
    'Nail Services': '💅',
    'Spa & Massage': '🧖',
    'Facial Services': '🧴',
    'Waxing': '✨',
    'Makeup': '💄'
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-gray-900">Services</h1>
          <p className="text-gray-600 mt-1">{services.length} services available</p>
        </div>
        <Button onClick={() => navigate('/dashboard/services')} leftIcon={<Plus className="w-4 h-4" />}>
          Add Service
        </Button>
      </div>

      {/* Category Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {serviceCategories.map((category) => {
          const categoryServices = getServicesByCategory(category);
          const avgPrice = categoryServices.length > 0
            ? categoryServices.reduce((sum, s) => sum + s.price, 0) / categoryServices.length
            : 0;
          
          return (
            <Card key={category} padding="md">
              <div className="text-center">
                <div className="text-3xl mb-2">{categoryIcons[category]}</div>
                <p className="text-lg font-bold text-gray-900">{categoryServices.length}</p>
                <p className="text-xs text-gray-600">{category}</p>
                <p className="text-xs text-gray-500 mt-1">Avg: ${avgPrice.toFixed(0)}</p>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Category Tabs */}
      <Card>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCategory('All')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeCategory === 'All' 
                ? 'bg-primary-100 text-primary-900' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All Services ({services.length})
          </button>
          {serviceCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeCategory === category 
                  ? 'bg-primary-100 text-primary-900' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {categoryIcons[category]} {category} ({getServicesByCategory(category).length})
            </button>
          ))}
        </div>
      </Card>

      {/* Services List */}
      {displayServices.length === 0 ? (
        <Card>
          <EmptyState
            icon={<Scissors className="w-12 h-12" />}
            title="No services found"
            description="Add services to start offering them to your clients"
            action={<Button onClick={() => navigate('/dashboard/services')}>Add Service</Button>}
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayServices.map((service) => (
            <Card
              key={service.id}
              className="cursor-pointer hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{service.name}</h3>
                  <Badge variant="default" size="sm" className="mt-1">
                    {service.category}
                  </Badge>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/services/${service.id}/edit`);
                    }}
                    className="p-1 text-gray-400 hover:text-primary-600 transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      // Handle delete
                    }}
                    className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {service.description && (
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{service.description}</p>
              )}

              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-gray-600">
                    <DollarSign className="w-4 h-4" />
                    <span>Price</span>
                  </div>
                  <span className="font-semibold text-gray-900">${service.price}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>Duration</span>
                  </div>
                  <span className="font-semibold text-gray-900">{service.duration} min</span>
                </div>
              </div>

              {service.variants && service.variants.length > 0 && (
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <p className="text-xs font-medium text-gray-500 mb-1">
                    {service.variants.length} variant(s) available
                  </p>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Services;
