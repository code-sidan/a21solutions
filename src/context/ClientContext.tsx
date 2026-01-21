import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Client } from '../types';
import { mockClients as initialClients } from '../data/mockClients';
import toast from 'react-hot-toast';

interface ClientContextType {
  clients: Client[];
  addClient: (client: Omit<Client, 'id' | 'totalVisits' | 'totalSpent' | 'joinDate'>) => void;
  updateClient: (id: number, updates: Partial<Client>) => void;
  getClientById: (id: number) => Client | undefined;
  searchClients: (query: string) => Client[];
}

const ClientContext = createContext<ClientContextType | undefined>(undefined);

export const ClientProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [clients, setClients] = useState<Client[]>(initialClients);

  const addClient = (clientData: Omit<Client, 'id' | 'totalVisits' | 'totalSpent' | 'joinDate'>) => {
    const newClient: Client = {
      ...clientData,
      id: Math.max(...clients.map(c => c.id), 0) + 1,
      totalVisits: 0,
      totalSpent: 0,
      joinDate: new Date().toISOString().split('T')[0]
    };
    
    setClients(prev => [...prev, newClient]);
    toast.success('Client added successfully!');
  };

  const updateClient = (id: number, updates: Partial<Client>) => {
    setClients(prev =>
      prev.map(client =>
        client.id === id ? { ...client, ...updates } : client
      )
    );
    toast.success('Client updated successfully!');
  };

  const getClientById = (id: number) => {
    return clients.find(client => client.id === id);
  };

  const searchClients = (query: string) => {
    const lowerQuery = query.toLowerCase();
    return clients.filter(client =>
      client.name.toLowerCase().includes(lowerQuery) ||
      client.phone.includes(query) ||
      client.email?.toLowerCase().includes(lowerQuery)
    );
  };

  const value = {
    clients,
    addClient,
    updateClient,
    getClientById,
    searchClients
  };

  return <ClientContext.Provider value={value}>{children}</ClientContext.Provider>;
};

export const useClients = (): ClientContextType => {
  const context = useContext(ClientContext);
  if (context === undefined) {
    throw new Error('useClients must be used within a ClientProvider');
  }
  return context;
};
