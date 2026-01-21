import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Appointment } from '../types';
import { mockAppointments as initialAppointments } from '../data/mockAppointments';
import toast from 'react-hot-toast';

interface AppointmentContextType {
  appointments: Appointment[];
  addAppointment: (appointment: Omit<Appointment, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateAppointment: (id: number, updates: Partial<Appointment>) => void;
  deleteAppointment: (id: number) => void;
  getAppointmentById: (id: number) => Appointment | undefined;
  getAppointmentsByDate: (date: string) => Appointment[];
  getAppointmentsByStaff: (staffId: number) => Appointment[];
  getAppointmentsByClient: (clientId: number) => Appointment[];
  getTodaysAppointments: () => Appointment[];
  getUpcomingAppointments: () => Appointment[];
}

const AppointmentContext = createContext<AppointmentContextType | undefined>(undefined);

export const AppointmentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);

  const addAppointment = (appointmentData: Omit<Appointment, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newAppointment: Appointment = {
      ...appointmentData,
      id: Math.max(...appointments.map(a => a.id), 0) + 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    setAppointments(prev => [...prev, newAppointment]);
    toast.success('Appointment created successfully!');
  };

  const updateAppointment = (id: number, updates: Partial<Appointment>) => {
    setAppointments(prev =>
      prev.map(apt =>
        apt.id === id
          ? { ...apt, ...updates, updatedAt: new Date().toISOString() }
          : apt
      )
    );
    toast.success('Appointment updated successfully!');
  };

  const deleteAppointment = (id: number) => {
    setAppointments(prev => prev.filter(apt => apt.id !== id));
    toast.success('Appointment deleted successfully!');
  };

  const getAppointmentById = (id: number) => {
    return appointments.find(apt => apt.id === id);
  };

  const getAppointmentsByDate = (date: string) => {
    return appointments.filter(apt => apt.date === date);
  };

  const getAppointmentsByStaff = (staffId: number) => {
    return appointments.filter(apt => apt.staffId === staffId);
  };

  const getAppointmentsByClient = (clientId: number) => {
    return appointments.filter(apt => apt.clientId === clientId);
  };

  const getTodaysAppointments = () => {
    const today = new Date().toISOString().split('T')[0];
    return appointments.filter(apt => apt.date === today);
  };

  const getUpcomingAppointments = () => {
    const today = new Date().toISOString().split('T')[0];
    return appointments
      .filter(apt => apt.date >= today && apt.status !== 'cancelled')
      .sort((a, b) => a.date.localeCompare(b.date));
  };

  const value = {
    appointments,
    addAppointment,
    updateAppointment,
    deleteAppointment,
    getAppointmentById,
    getAppointmentsByDate,
    getAppointmentsByStaff,
    getAppointmentsByClient,
    getTodaysAppointments,
    getUpcomingAppointments
  };

  return (
    <AppointmentContext.Provider value={value}>
      {children}
    </AppointmentContext.Provider>
  );
};

export const useAppointments = (): AppointmentContextType => {
  const context = useContext(AppointmentContext);
  if (context === undefined) {
    throw new Error('useAppointments must be used within an AppointmentProvider');
  }
  return context;
};
