import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Calendar, 
  CalendarCheck, 
  Users, 
  UsersRound,
  Scissors,
  BarChart3,
  Megaphone,
  ClipboardList,
  Package,
  Crown,
  MessageSquare,
  UserCheck,
  Settings,
  Sparkles,
  FileText
} from 'lucide-react';

interface NavItem {
  name: string;
  path: string;
  icon: React.ReactNode;
  badge?: string;
}

const navItems: NavItem[] = [
  { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
  { name: 'Calendar', path: '/dashboard/calendar', icon: <Calendar className="w-5 h-5" />, badge: '3' },
  { name: 'Appointments', path: '/dashboard/appointments', icon: <CalendarCheck className="w-5 h-5" /> },
  { name: 'Clients', path: '/dashboard/clients', icon: <Users className="w-5 h-5" /> },
  { name: 'Staff', path: '/dashboard/staff', icon: <UsersRound className="w-5 h-5" /> },
  { name: 'Services', path: '/dashboard/services', icon: <Scissors className="w-5 h-5" /> },
  { name: 'Invoices', path: '/dashboard/invoices', icon: <FileText className="w-5 h-5" /> },
  { name: 'Reports', path: '/dashboard/reports', icon: <BarChart3 className="w-5 h-5" /> },
  { name: 'Marketing', path: '/dashboard/marketing', icon: <Megaphone className="w-5 h-5" /> },
  { name: 'Waitlist', path: '/dashboard/waitlist', icon: <ClipboardList className="w-5 h-5" /> },
  { name: 'Packages', path: '/dashboard/packages', icon: <Package className="w-5 h-5" /> },
  { name: 'Memberships', path: '/dashboard/memberships', icon: <Crown className="w-5 h-5" />, badge: 'New' },
  { name: 'WhatsApp', path: '/dashboard/whatsapp', icon: <MessageSquare className="w-5 h-5" /> },
  { name: 'Check-In', path: '/dashboard/checkin', icon: <UserCheck className="w-5 h-5" /> },
  { name: 'Settings', path: '/dashboard/settings', icon: <Settings className="w-5 h-5" /> },
];

interface SidebarProps {
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-30 lg:hidden transition-opacity duration-300"
        />
      )}
      
      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-40 h-full w-64 bg-white border-r border-gray-200 shadow-xl
          transform transition-all duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:static
        `}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-center h-16 border-b border-gray-200 px-4 bg-gradient-to-r from-primary-50 to-secondary-50">
            <div className="flex items-center space-x-2 group cursor-pointer">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-600 via-primary-500 to-secondary-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30 transform group-hover:scale-110 transition-transform duration-300">
                  <Scissors className="w-5 h-5 text-white" />
                </div>
                <div className="absolute -top-1 -right-1">
                  <Sparkles className="w-4 h-4 text-yellow-400 animate-pulse" />
                </div>
              </div>
              <div>
                <span className="text-xl font-heading font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                  Glamour
                </span>
                <div className="text-xs text-gray-500 font-medium">Pro Suite</div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-4 px-3 scrollbar-thin">
            <ul className="space-y-1">
              {navItems.map((item, index) => (
                <li 
                  key={item.path}
                  className="animate-slide-right"
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  <NavLink
                    to={item.path}
                    end={item.path === '/dashboard'}
                    className={({ isActive }) =>
                      `group flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                        isActive
                          ? 'bg-gradient-to-r from-primary-50 to-primary-100 text-primary-700 shadow-sm'
                          : 'text-gray-700 hover:bg-gray-50 hover:text-primary-600'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <div className="flex items-center space-x-3">
                          <div className={`${isActive ? 'text-primary-600' : 'text-gray-500 group-hover:text-primary-500'} transition-colors duration-200`}>
                            {item.icon}
                          </div>
                          <span className="font-medium">{item.name}</span>
                        </div>
                        {item.badge && (
                          <span className={`
                            px-2 py-0.5 text-xs font-semibold rounded-full
                            ${isActive 
                              ? 'bg-primary-600 text-white' 
                              : 'bg-primary-100 text-primary-700'
                            }
                          `}>
                            {item.badge}
                          </span>
                        )}
                        {isActive && (
                          <div className="absolute left-0 w-1 h-8 bg-gradient-to-b from-primary-600 to-secondary-500 rounded-r-full" />
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Upgrade Banner */}
          <div className="p-3 border-t border-gray-200">
            <div className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-500 to-secondary-500 rounded-xl p-4 shadow-lg">
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
              <div className="relative">
                <div className="flex items-center space-x-2 mb-2">
                  <Crown className="w-5 h-5 text-yellow-300" />
                  <span className="text-white font-semibold text-sm">Upgrade to Pro</span>
                </div>
                <p className="text-white/90 text-xs mb-3">
                  Unlock all features and get unlimited access
                </p>
                <button className="w-full bg-white text-primary-600 px-3 py-2 rounded-lg text-sm font-semibold hover:bg-opacity-90 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                  Upgrade Now
                </button>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 p-4">
            <div className="text-xs text-gray-500 text-center">
              © 2025 A21 Solutions
              <div className="mt-1 text-[10px] text-gray-400">
                v1.0.0 • Made with ❤️
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
