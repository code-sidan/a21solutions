import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopBar from './TopBar';

const DashboardLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="flex h-screen overflow-hidden bg-gradient-to-br from-gray-50 via-white to-primary-50/20">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* TopBar */}
        <TopBar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto">
            <Outlet />
          </div>
        </main>
        
        {/* Footer */}
        <footer className="border-t border-gray-200 bg-white/80 backdrop-blur-sm py-4 px-6">
          <div className="flex flex-col md:flex-row items-center justify-between text-sm text-gray-600">
            <div className="flex items-center space-x-4">
              <span>© 2025 A21 Solutions</span>
              <span className="hidden md:inline">•</span>
              <button onClick={() => navigate('/dashboard/settings')} className="hover:text-primary-600 transition-colors">Privacy</button>
              <span>•</span>
              <button onClick={() => navigate('/dashboard/settings')} className="hover:text-primary-600 transition-colors">Terms</button>
            </div>
            <div className="mt-2 md:mt-0 flex items-center space-x-2">
              <span className="text-xs">Powered by</span>
              <span className="font-semibold text-gradient-primary">A21 Solutions</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default DashboardLayout;
