import React, { useState } from 'react';
import { Filter, Search, Download, Eye, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import ComplaintCard, { Complaint } from '../components/ComplaintCard';

const AuthorityDashboard: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');

  // Mock complaints data for authority
  const complaints: Complaint[] = [
    {
      id: 'C001',
      title: 'सड़क की खराब हालत',
      description: 'मेन रोड पर बड़े गड्ढे हैं जो दुर्घटना का कारण बन रहे हैं',
      status: 'inprogress',
      date: '2024-01-15',
      location: 'मेन रोड, वार्ड 3',
      priority: 'high'
    },
    {
      id: 'C002',
      title: 'पानी की आपूर्ति में समस्या',
      description: 'तीन दिनों से पानी नहीं आ रहा है',
      status: 'escalated',
      date: '2024-01-14',
      location: 'वार्ड 5',
      priority: 'high'
    },
    {
      id: 'C003',
      title: 'स्ट्रीट लाइट की समस्या',
      description: 'रात में सड़क की रोशनी नहीं होती है',
      status: 'pending',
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
      priority: 'low'
    }
  ];

  const filteredComplaints = complaints.filter(complaint => {
    const matchesSearch = complaint.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         complaint.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || complaint.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || complaint.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const statusCounts = {
    all: complaints.length,
    pending: complaints.filter(c => c.status === 'pending').length,
    inprogress: complaints.filter(c => c.status === 'inprogress').length,
    resolved: complaints.filter(c => c.status === 'resolved').length,
    escalated: complaints.filter(c => c.status === 'escalated').length,
  };

  const priorityCounts = {
    high: complaints.filter(c => c.priority === 'high').length,
    medium: complaints.filter(c => c.priority === 'medium').length,
    low: complaints.filter(c => c.priority === 'low').length,
  };

  const updateComplaintStatus = (complaintId: string, newStatus: string) => {
    // In a real app, this would make an API call
    console.log(`Updating complaint ${complaintId} to status: ${newStatus}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          अधिकारी डैशबोर्ड
        </h1>
        <p className="text-gray-600">
          नागरिक शिकायतों का प्रबंधन और समाधान करें
        </p>
      </div>

      {/* Statistics Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        <div className="bg-white rounded-lg p-6 text-center shadow-sm">
          <div className="text-3xl font-bold text-gray-900 mb-2">{statusCounts.all}</div>
          <div className="text-sm text-gray-600">कुल शिकायतें</div>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
          <div className="text-3xl font-bold text-yellow-800 mb-2">{statusCounts.pending}</div>
          <div className="text-sm text-yellow-700">लंबित</div>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
          <div className="text-3xl font-bold text-blue-800 mb-2">{statusCounts.inprogress}</div>
          <div className="text-sm text-blue-700">प्रगति में</div>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <div className="text-3xl font-bold text-red-800 mb-2">{statusCounts.escalated}</div>
          <div className="text-sm text-red-700">एस्केलेट हुई</div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
          <div className="text-3xl font-bold text-green-800 mb-2">{statusCounts.resolved}</div>
          <div className="text-sm text-green-700">हल हुई</div>
        </div>
      </div>

      {/* Priority Overview */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">प्राथमिकता के अनुसार</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="w-8 h-8 bg-red-500 rounded-full mx-auto mb-2"></div>
            <div className="text-2xl font-bold text-red-600">{priorityCounts.high}</div>
            <div className="text-sm text-gray-600">उच्च प्राथमिकता</div>
          </div>
          <div className="text-center">
            <div className="w-8 h-8 bg-yellow-500 rounded-full mx-auto mb-2"></div>
            <div className="text-2xl font-bold text-yellow-600">{priorityCounts.medium}</div>
            <div className="text-sm text-gray-600">मध्यम प्राथमिकता</div>
          </div>
          <div className="text-center">
            <div className="w-8 h-8 bg-green-500 rounded-full mx-auto mb-2"></div>
            <div className="text-2xl font-bold text-green-600">{priorityCounts.low}</div>
            <div className="text-sm text-gray-600">कम प्राथमिकता</div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="relative">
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
            <option value="escalated">एस्केलेट हुई ({statusCounts.escalated})</option>
            <option value="resolved">हल हुई ({statusCounts.resolved})</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
          >
            <option value="all">सभी प्राथमिकता</option>
            <option value="high">उच्च प्राथमिकता</option>
            <option value="medium">मध्यम प्राथमिकता</option>
            <option value="low">कम प्राथमिकता</option>
          </select>
        </div>

        <div className="flex flex-wrap gap-2 mt-4">
          <button className="px-4 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors flex items-center space-x-2">
            <Download className="h-4 w-4" />
            <span>रिपोर्ट एक्सपोर्ट करें</span>
          </button>
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
            बल्क एक्शन
          </button>
        </div>
      </div>

      {/* Complaints List */}
      <div className="space-y-4">
        {filteredComplaints.length > 0 ? (
          filteredComplaints.map((complaint) => (
            <div key={complaint.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                <div className="flex-1">
                  <ComplaintCard complaint={complaint} />
                </div>
                
                <div className="flex flex-col sm:flex-row gap-2 min-w-max">
                  <button className="flex items-center space-x-1 px-3 py-2 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                    <Eye className="h-4 w-4" />
                    <span>देखें</span>
                  </button>
                  
                  {complaint.status === 'pending' && (
                    <button 
                      onClick={() => updateComplaintStatus(complaint.id, 'inprogress')}
                      className="flex items-center space-x-1 px-3 py-2 text-sm bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                    >
                      <Clock className="h-4 w-4" />
                      <span>शुरू करें</span>
                    </button>
                  )}
                  
                  {complaint.status === 'inprogress' && (
                    <button 
                      onClick={() => updateComplaintStatus(complaint.id, 'resolved')}
                      className="flex items-center space-x-1 px-3 py-2 text-sm bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                    >
                      <CheckCircle className="h-4 w-4" />
                      <span>पूर्ण</span>
                    </button>
                  )}
                  
                  <button className="flex items-center space-x-1 px-3 py-2 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors">
                    <AlertTriangle className="h-4 w-4" />
                    <span>एस्केलेट</span>
                  </button>
                </div>
              </div>
            </div>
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

      {/* Quick Actions */}
      <div className="mt-12 bg-orange-50 border border-orange-200 rounded-xl p-6">
        <h3 className="font-semibold text-orange-900 mb-4">
          त्वरित कार्य
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="p-4 bg-white border border-orange-200 rounded-lg hover:bg-orange-50 transition-colors text-left">
            <div className="font-medium text-orange-900 mb-1">मासिक रिपोर्ट</div>
            <div className="text-sm text-orange-700">पिछले महीने का सारांश</div>
          </button>
          <button className="p-4 bg-white border border-orange-200 rounded-lg hover:bg-orange-50 transition-colors text-left">
            <div className="font-medium text-orange-900 mb-1">टीम मैनेजमेंट</div>
            <div className="text-sm text-orange-700">स्टाफ और असाइनमेंट</div>
          </button>
          <button className="p-4 bg-white border border-orange-200 rounded-lg hover:bg-orange-50 transition-colors text-left">
            <div className="font-medium text-orange-900 mb-1">एनालिटिक्स</div>
            <div className="text-sm text-orange-700">प्रदर्शन डेटा देखें</div>
          </button>
          <button className="p-4 bg-white border border-orange-200 rounded-lg hover:bg-orange-50 transition-colors text-left">
            <div className="font-medium text-orange-900 mb-1">सेटिंग्स</div>
            <div className="text-sm text-orange-700">सिस्टम कॉन्फ़िगरेशन</div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthorityDashboard;