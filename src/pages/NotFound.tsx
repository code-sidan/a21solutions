import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { Button } from '../components/ui';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-gray-300">404</h1>
        <h2 className="text-3xl font-heading font-bold text-gray-900 mb-2 mt-4">
          Page Not Found
        </h2>
        <p className="text-gray-600 mb-8">The page you're looking for doesn't exist.</p>
        <Link to="/dashboard">
          <Button leftIcon={<Home className="w-4 h-4" />}>
            Go Home
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
