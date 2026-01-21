import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Service } from '../types';
import { mockServices as initialServices } from '../data/mockServices';
import toast from 'react-hot-toast';

interface ServiceContextType {
  services: Service[];
  addService: (service: Omit<Service, 'id'>) => void;
  updateService: (id: number, updates: Partial<Service>) => void;
  getServiceById: (id: number) => Service | undefined;
  getActiveServices: () => Service[];
  getServicesByCategory: (category: string) => Service[];
}

const ServiceContext = createContext<ServiceContextType | undefined>(undefined);

export const ServiceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [services, setServices] = useState<Service[]>(initialServices);

  const addService = (serviceData: Omit<Service, 'id'>) => {
    const newService: Service = {
      ...serviceData,
      id: Math.max(...services.map(s => s.id), 0) + 1
    };
    
    setServices(prev => [...prev, newService]);
    toast.success('Service added successfully!');
  };

  const updateService = (id: number, updates: Partial<Service>) => {
    setServices(prev =>
      prev.map(service =>
        service.id === id ? { ...service, ...updates } : service
      )
    );
    toast.success('Service updated successfully!');
  };

  const getServiceById = (id: number) => {
    return services.find(service => service.id === id);
  };

  const getActiveServices = () => {
    return services.filter(service => service.isActive);
  };

  const getServicesByCategory = (category: string) => {
    if (category === 'All') return services;
    return services.filter(service => service.category === category);
  };

  const value = {
    services,
    addService,
    updateService,
    getServiceById,
    getActiveServices,
    getServicesByCategory
  };

  return <ServiceContext.Provider value={value}>{children}</ServiceContext.Provider>;
};

export const useServices = (): ServiceContextType => {
  const context = useContext(ServiceContext);
  if (context === undefined) {
    throw new Error('useServices must be used within a ServiceProvider');
  }
  return context;
};
