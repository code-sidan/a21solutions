import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Staff } from '../types';
import { mockStaff as initialStaff } from '../data/mockStaff';
import toast from 'react-hot-toast';

interface StaffContextType {
  staff: Staff[];
  addStaff: (staff: Omit<Staff, 'id' | 'totalAppointments' | 'joinDate'>) => void;
  updateStaff: (id: number, updates: Partial<Staff>) => void;
  getStaffById: (id: number) => Staff | undefined;
  getActiveStaff: () => Staff[];
}

const StaffContext = createContext<StaffContextType | undefined>(undefined);

export const StaffProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [staff, setStaff] = useState<Staff[]>(initialStaff);

  const addStaff = (staffData: Omit<Staff, 'id' | 'totalAppointments' | 'joinDate'>) => {
    const newStaff: Staff = {
      ...staffData,
      id: Math.max(...staff.map(s => s.id), 0) + 1,
      totalAppointments: 0,
      joinDate: new Date().toISOString().split('T')[0]
    };
    
    setStaff(prev => [...prev, newStaff]);
    toast.success('Staff member added successfully!');
  };

  const updateStaff = (id: number, updates: Partial<Staff>) => {
    setStaff(prev =>
      prev.map(s =>
        s.id === id ? { ...s, ...updates } : s
      )
    );
    toast.success('Staff member updated successfully!');
  };

  const getStaffById = (id: number) => {
    return staff.find(s => s.id === id);
  };

  const getActiveStaff = () => {
    return staff.filter(s => s.status === 'active');
  };

  const value = {
    staff,
    addStaff,
    updateStaff,
    getStaffById,
    getActiveStaff
  };

  return <StaffContext.Provider value={value}>{children}</StaffContext.Provider>;
};

export const useStaff = (): StaffContextType => {
  const context = useContext(StaffContext);
  if (context === undefined) {
    throw new Error('useStaff must be used within a StaffProvider');
  }
  return context;
};
