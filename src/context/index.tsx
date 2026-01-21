import React, { ReactNode } from 'react';
import { AuthProvider } from './AuthContext';
import { AppointmentProvider } from './AppointmentContext';
import { ClientProvider } from './ClientContext';
import { StaffProvider } from './StaffContext';
import { ServiceProvider } from './ServiceContext';

interface AppProvidersProps {
  children: ReactNode;
}

export const AppProviders: React.FC<AppProvidersProps> = ({ children }) => {
  return (
    <AuthProvider>
      <AppointmentProvider>
        <ClientProvider>
          <StaffProvider>
            <ServiceProvider>
              {children}
            </ServiceProvider>
          </StaffProvider>
        </ClientProvider>
      </AppointmentProvider>
    </AuthProvider>
  );
};
