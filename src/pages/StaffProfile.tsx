import React from 'react';
import { UserCheck } from 'lucide-react';

const StaffProfile: React.FC = () => {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="text-center">
        <UserCheck className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h2 className="text-2xl font-heading font-bold text-gray-900 mb-2">
          Staff Profile
        </h2>
        <p className="text-gray-600">Coming soon</p>
      </div>
    </div>
  );
};

export default StaffProfile;
