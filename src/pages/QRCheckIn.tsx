import React from 'react';
import { QrCode } from 'lucide-react';

const QRCheckIn: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="text-center">
        <QrCode className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h2 className="text-2xl font-heading font-bold text-gray-900 mb-2">
          QR Code Check-In
        </h2>
        <p className="text-gray-600">Coming soon</p>
      </div>
    </div>
  );
};

export default QRCheckIn;
