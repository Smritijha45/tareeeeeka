import React, { useState } from 'react';
import { Filter, Search } from 'lucide-react';
import ComplaintCard, { Complaint } from '../components/ComplaintCard';
import { useLanguage } from '../contexts/LanguageContext';
import { Link } from 'react-router-dom';

const TrackComplaints: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const { translate } = useLanguage();

  // Mock complaints data
  const complaints: Complaint[] = [
    {
      id: 'C001',
      title: 'सड़क की खराब हालत',
      description: 'मेन रोड पर बड़े गड्ढे हैं जो दुर्घटना का कारण बन रहे हैं। बारिश के बाद स्थिति और भी खराब हो गई है।',
      status: 'inprogress',
      date: '2024-01-15',
      location: 'मेन रोड, वार्ड 3',
      priority: 'high'
    },
    {
      id: 'C002',
      title: 'पानी की आपूर्ति में समस्या',
      description: 'तीन दिनों से पानी नहीं आ रहा है। पूरे इलाके में यही समस्या है।',
      status: 'escalated',
      date: '2024-01-14',
      location: 'वार्ड 5',
      priority: 'high'
    },
    {
      id: 'C003',
      title: 'स्ट्रीट लाइट की समस्या',
      description: 'रात में सड़क की रोशनी नहीं होती है',
      status: 'resolved',
      date: '2024-01-12',
      location: 'गांधी चौक',
      priority: 'medium'
    },
    {
      id: 'C004',
      title: 'कचरा साफ नहीं हो रहा',
      description: 'हफ्ते भर से कचरा इकट्ठा हो रहा है',
      status: 'pending',
      date: '2024-01-10',
      location: 'पार्क के पास',
      priority: 'medium'
    },
    {
      id: 'C005',
      title: 'नाली का पानी सड़क पर',
      description: 'नाली का गंदा पानी सड़क पर बह रहा है',
      status: 'inprogress',
      date: '2024-01-08',
      location: 'स्कूल के सामने',
      priority: 'high'
    }
  ];

  const filteredComplaints = complaints.filter(complaint => {
    const matchesSearch = complaint.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         complaint.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || complaint.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statusCounts = {
    all: complaints.length,
    pending: complaints.filter(c => c.status === 'pending').length,
    inprogress: complaints.filter(c => c.status === 'inprogress').length,
    resolved: complaints.filter(c => c.status === 'resolved').length,
    escalated: complaints.filter(c => c.status === 'escalated').length,
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          शिकायत ट्रैकिंग
        </h1>
        <p className="text-gray-600">
          अपनी सभी शिकायतों की स्थिति देखें और ट्रैक करें
        </p>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="शिकायत खोजें..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
          >
            <option value="all">सभी स्थिति ({statusCounts.all})</option>
            <option value="pending">लंबित ({statusCounts.pending})</option>
            <option value="inprogress">प्रगति में ({statusCounts.inprogress})</option>
            <option value="resolved">हल हुई ({statusCounts.resolved})</option>
            <option value="escalated">एस्केलेट हुई ({statusCounts.escalated})</option>
          </select>
        </div>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-yellow-100 border border-yellow-200 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-yellow-800">{statusCounts.pending}</div>
          <div className="text-sm text-yellow-700">लंबित</div>
        </div>
        <div className="bg-blue-100 border border-blue-200 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-blue-800">{statusCounts.inprogress}</div>
          <div className="text-sm text-blue-700">प्रगति में</div>
        </div>
        <div className="bg-green-100 border border-green-200 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-green-800">{statusCounts.resolved}</div>
          <div className="text-sm text-green-700">हल हुई</div>
        </div>
        <div className="bg-red-100 border border-red-200 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-red-800">{statusCounts.escalated}</div>
          <div className="text-sm text-red-700">एस्केलेट हुई</div>
        </div>
      </div>

      {/* Complaints List */}
      <div className="space-y-4">
        {filteredComplaints.length > 0 ? (
          filteredComplaints.map((complaint) => (
            <Link key={complaint.id} to={`/complaint/${complaint.id}`}>
              <ComplaintCard complaint={complaint} />
            </Link>
          ))
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-500 mb-4">
              <Filter className="h-12 w-12 mx-auto mb-2" />
              <p>कोई शिकायत नहीं मिली</p>
            </div>
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="text-orange-600 hover:text-orange-700 font-medium"
              >
                सभी शिकायतें देखें
              </button>
            )}
          </div>
        )}
      </div>

      {/* Help Section */}
      <div className="mt-12 bg-orange-50 border border-orange-200 rounded-lg p-6">
        <h3 className="font-semibold text-orange-900 mb-2">
          मदद चाहिए?
        </h3>
        <p className="text-orange-800 text-sm mb-4">
          यदि आपकी शिकायत 48 घंटे में स्वीकार नहीं होती, तो वह अपने आप उच्च अधिकारी को भेज दी जाएगी।
        </p>
        <div className="flex flex-col sm:flex-row gap-2">
          <button className="px-4 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors">
            हेल्पलाइन: 1800-XXX-XXXX
          </button>
          <button className="px-4 py-2 border border-orange-300 text-orange-700 rounded-lg text-sm font-medium hover:bg-orange-100 transition-colors">
            ईमेल सपोर्ट
          </button>
        </div>
      </div>
    </div>
  );
};

export default TrackComplaints;