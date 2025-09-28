import React, { useState } from 'react';
import { User, Phone, Settings, LogOut, Bell, Shield } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage, SUPPORTED_LANGUAGES } from '../contexts/LanguageContext';

const Profile: React.FC = () => {
  const { user, logout } = useAuth();
  const { currentLanguage, setLanguage, translate } = useLanguage();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          प्रोफाइल
        </h1>
        <p className="text-gray-600">
          अपनी जानकारी और सेटिंग्स देखें व अपडेट करें
        </p>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center">
            <User className="h-8 w-8 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              उपयोगकर्ता
            </h2>
            <p className="text-gray-600">
              {user?.phone ? `+91-${user.phone}` : 'फोन नंबर'}
            </p>
            <span className={`inline-block px-2 py-1 text-xs rounded-full font-medium ${
              user?.role === 'authority' 
                ? 'bg-blue-100 text-blue-800' 
                : 'bg-green-100 text-green-800'
            }`}>
              {user?.role === 'authority' ? 'अधिकारी' : 'नागरिक'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-orange-600">24</div>
            <div className="text-sm text-gray-600">कुल शिकायतें</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">18</div>
            <div className="text-sm text-gray-600">हल हुई</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">75%</div>
            <div className="text-sm text-gray-600">सफलता दर</div>
          </div>
        </div>
      </div>

      {/* Settings */}
      <div className="space-y-6">
        {/* Language Settings */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Settings className="h-5 w-5 mr-2" />
            भाषा सेटिंग्स
          </h3>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              पसंदीदा भाषा
            </label>
            <select
              value={currentLanguage.code}
              onChange={(e) => {
                const language = SUPPORTED_LANGUAGES.find(lang => lang.code === e.target.value);
                if (language) setLanguage(language);
              }}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            >
              {SUPPORTED_LANGUAGES.map((language) => (
                <option key={language.code} value={language.code}>
                  {language.nativeName} ({language.name})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Bell className="h-5 w-5 mr-2" />
            सूचना सेटिंग्स
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">शिकायत अपडेट</p>
                <p className="text-sm text-gray-500">जब आपकी शिकायत की स्थिति बदले</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={notificationsEnabled}
                  onChange={(e) => setNotificationsEnabled(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-600"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Phone className="h-5 w-5 mr-2" />
            संपर्क जानकारी
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                फोन नंबर
              </label>
              <input
                type="tel"
                value={user?.phone || ''}
                disabled
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-500"
              />
            </div>
            <p className="text-sm text-gray-500">
              फोन नंबर बदलने के लिए कस्टमर सपोर्ट से संपर्क करें
            </p>
          </div>
        </div>

        {/* Privacy & Security */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Shield className="h-5 w-5 mr-2" />
            गोपनीयता और सुरक्षा
          </h3>
          <div className="space-y-3">
            <button className="w-full text-left px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors">
              डेटा एक्सपोर्ट करें
            </button>
            <button className="w-full text-left px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors">
              खाता डिलीट करें
            </button>
            <button className="w-full text-left px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors">
              प्राइवेसी पॉलिसी
            </button>
          </div>
        </div>

        {/* Logout */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors"
          >
            <LogOut className="h-5 w-5" />
            <span>लॉग आउट</span>
          </button>
        </div>

        {/* Help & Support */}
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-6">
          <h3 className="font-semibold text-orange-900 mb-2">
            मदद और सपोर्ट
          </h3>
          <p className="text-orange-800 text-sm mb-4">
            किसी भी समस्या के लिए हमसे संपर्क करें
          </p>
          <div className="space-y-2">
            <p className="text-orange-800 text-sm">
              📞 हेल्पलाइन: 1800-XXX-XXXX
            </p>
            <p className="text-orange-800 text-sm">
              ✉️ ईमेल: support@tareeka.gov.in
            </p>
            <p className="text-orange-800 text-sm">
              🕒 सेवा समय: सुबह 9 से शाम 6 बजे तक
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;