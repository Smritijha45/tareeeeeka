import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Plus, FileText, User } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Navigation: React.FC = () => {
  const location = useLocation();
  const { translate } = useLanguage();

  const navItems = [
    { path: '/home', icon: Home, label: translate('nav.home') },
    { path: '/submit', icon: Plus, label: translate('nav.submit') },
    { path: '/track', icon: FileText, label: translate('nav.track') },
    { path: '/profile', icon: User, label: translate('nav.profile') },
  ];

  return (
    <>
      {/* Mobile/Tablet Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 md:hidden z-30">
        <div className="grid grid-cols-4">
          {navItems.map(({ path, icon: Icon, label }) => (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center py-3 px-2 text-xs font-medium transition-colors ${
                location.pathname === path
                  ? 'text-orange-600 bg-orange-50'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Icon className="h-6 w-6 mb-1" />
              <span className="truncate">{label}</span>
            </Link>
          ))}
        </div>
      </nav>

      {/* Desktop Top Navigation */}
      <nav className="hidden md:block bg-white border-b border-gray-200 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {navItems.map(({ path, icon: Icon, label }) => (
              <Link
                key={path}
                to={path}
                className={`flex items-center space-x-2 py-4 px-2 text-sm font-medium border-b-2 transition-colors ${
                  location.pathname === path
                    ? 'text-orange-600 border-orange-600'
                    : 'text-gray-500 border-transparent hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navigation;