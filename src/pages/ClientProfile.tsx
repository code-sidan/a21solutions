import React from 'react';
import { User } from 'lucide-react';

const ClientProfile: React.FC = () => {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="text-center">
        <User className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h2 className="text-2xl font-heading font-bold text-gray-900 mb-2">
          Client Profile
        </h2>
        <p className="text-gray-600">Coming soon</p>
      </div>
    </div>
  );
};

export default ClientProfile;
