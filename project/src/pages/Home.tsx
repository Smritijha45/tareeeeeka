import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, FileText, Bell, TrendingUp } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import ComplaintCard, { Complaint } from '../components/ComplaintCard';

const Home: React.FC = () => {
  const { translate, speakText } = useLanguage();
  const { user } = useAuth();

  // Mock recent complaints
  const recentComplaints: Complaint[] = [
    {
      id: 'C001',
      title: 'सड़क की खराब हालत',
      description: 'मेन रोड पर बड़े गड्ढे हैं जो दुर्घटना का कारण बन रहे हैं',
      status: 'inprogress',
      date: '2024-01-15',
      location: 'मेन रोड',
      priority: 'high'
    },
    {
      id: 'C002',
      title: 'पानी की आपूर्ति में समस्या',
      description: 'तीन दिनों से पानी नहीं आ रहा है',
      status: 'pending',
      date: '2024-01-14',
      location: 'वार्ड 5',
      priority: 'medium'
    }
  ];

  const quickActions = [
    {
      title: 'नई शिकायत दर्ज करें',
      description: 'आवाज या टेक्स्ट से शिकायत दर्ज करें',
      icon: Plus,
      link: '/submit',
      color: 'bg-orange-500 hover:bg-orange-600'
    },
    {
      title: 'शिकायतों को ट्रैक करें',
      description: 'अपनी शिकायतों की स्थिति देखें',
      icon: FileText,
      link: '/track',
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    {
      title: 'नोटिस बोर्ड',
      description: 'सरकारी अपडेट और सूचनाएं',
      icon: Bell,
      link: '/notices',
      color: 'bg-green-500 hover:bg-green-600'
    },
    {
      title: 'प्रगति रिपोर्ट',
      description: 'क्षेत्रीय सुधार की स्थिति',
      icon: TrendingUp,
      link: '/progress',
      color: 'bg-purple-500 hover:bg-purple-600'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-orange-500 to-yellow-500 rounded-2xl p-6 mb-8 text-white">
        <h2 className="text-2xl font-bold mb-2">
          स्वागत है, {user?.phone ? `+91-${user.phone}` : 'नागरिक'}
        </h2>
        <p className="text-orange-100 mb-4">
          आपकी आवाज, आपका अधिकार। शिकायत दर्ज करें और समाधान पाएं।
        </p>
        <Link
          to="/submit"
          onClick={() => speakText('नई शिकायत दर्ज करने के लिए क्लिक करें')}
          className="inline-flex items-center space-x-2 bg-white text-orange-600 px-6 py-3 rounded-lg font-semibold hover:bg-orange-50 transition-colors"
        >
          <Plus className="h-5 w-5" />
          <span>नई शिकायत दर्ज करें</span>
        </Link>
      </div>

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {quickActions.map((action, index) => (
          <Link
            key={index}
            to={action.link}
            className={`${action.color} text-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all transform hover:scale-105`}
          >
            <action.icon className="h-8 w-8 mb-4" />
            <h3 className="font-semibold text-lg mb-2">{action.title}</h3>
            <p className="text-sm opacity-90">{action.description}</p>
          </Link>
        ))}
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg p-6 text-center shadow-sm">
          <div className="text-3xl font-bold text-orange-600 mb-2">24</div>
          <div className="text-sm text-gray-600">कुल शिकायतें</div>
        </div>
        <div className="bg-white rounded-lg p-6 text-center shadow-sm">
          <div className="text-3xl font-bold text-green-600 mb-2">18</div>
          <div className="text-sm text-gray-600">हल हुई</div>
        </div>
        <div className="bg-white rounded-lg p-6 text-center shadow-sm">
          <div className="text-3xl font-bold text-blue-600 mb-2">4</div>
          <div className="text-sm text-gray-600">प्रगति में</div>
        </div>
        <div className="bg-white rounded-lg p-6 text-center shadow-sm">
          <div className="text-3xl font-bold text-yellow-600 mb-2">2</div>
          <div className="text-sm text-gray-600">लंबित</div>
        </div>
      </div>

      {/* Recent Complaints */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-gray-900">हाल की शिकायतें</h3>
          <Link
            to="/track"
            className="text-orange-600 hover:text-orange-700 font-medium text-sm"
          >
            सभी देखें →
          </Link>
        </div>
        <div className="space-y-4">
          {recentComplaints.map((complaint) => (
            <ComplaintCard
              key={complaint.id}
              complaint={complaint}
              onClick={() => {/* Navigate to detail */}}
            />
          ))}
        </div>
      </div>

      {/* Community Notice */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-3">
          <Bell className="h-5 w-5 text-blue-600" />
          <h3 className="font-semibold text-blue-900">सामुदायिक सूचना</h3>
        </div>
        <p className="text-blue-800 text-sm">
          कल रात 10 बजे से सुबह 6 बजे तक पानी की आपूर्ति बंद रहेगी। रखरखाव का काम होगा।
        </p>
        <p className="text-blue-600 text-xs mt-2">2 घंटे पहले</p>
      </div>
    </div>
  );
};

export default Home;