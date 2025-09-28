import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, Clock, User, CheckCircle, XCircle, Camera } from 'lucide-react';

const ComplaintDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [verificationStatus, setVerificationStatus] = useState<'pending' | 'verified' | 'not_fixed'>('pending');

  // Mock complaint data
  const complaint = {
    id: 'C001',
    title: 'सड़क की खराब हालत',
    description: 'मेन रोड पर बड़े गड्ढे हैं जो दुर्घटना का कारण बन रहे हैं। बारिश के बाद स्थिति और भी खराब हो गई है। लोगों को बहुत परेशानी हो रही है।',
    status: 'inprogress',
    date: '2024-01-15',
    location: 'मेन रोड, वार्ड 3',
    priority: 'high',
    category: 'road',
    submittedBy: '+91-98765XXXXX',
    assignedTo: 'श्री राम कुमार (रोड इंजीनियर)',
    timeline: [
      { date: '2024-01-15', status: 'submitted', message: 'शिकायत दर्ज की गई' },
      { date: '2024-01-16', status: 'acknowledged', message: 'शिकायत स्वीकार की गई' },
      { date: '2024-01-17', status: 'assigned', message: 'रोड इंजीनियर को सौंपी गई' },
      { date: '2024-01-18', status: 'inprogress', message: 'काम शुरू किया गया' }
    ]
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'inprogress': return 'bg-blue-100 text-blue-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      case 'escalated': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return 'लंबित';
      case 'inprogress': return 'प्रगति में';
      case 'resolved': return 'हल हो गया';
      case 'escalated': return 'बढ़ाया गया';
      default: return status;
    }
  };

  const handleVerification = (status: 'verified' | 'not_fixed') => {
    setVerificationStatus(status);
    // In a real app, this would make an API call
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center mb-6">
        <button
          onClick={() => navigate(-1)}
          className="mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="h-6 w-6" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            शिकायत विवरण
          </h1>
          <p className="text-gray-600">ID: {complaint.id}</p>
        </div>
      </div>

      {/* Status Card */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(complaint.status)}`}>
            {getStatusText(complaint.status)}
          </span>
          <div className="text-sm text-gray-500">
            दर्ज की गई: {new Date(complaint.date).toLocaleDateString('hi-IN')}
          </div>
        </div>

        <h2 className="text-xl font-semibold text-gray-900 mb-3">
          {complaint.title}
        </h2>

        <p className="text-gray-700 mb-4">
          {complaint.description}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4 text-gray-400" />
            <span>{complaint.location}</span>
          </div>
          <div className="flex items-center space-x-2">
            <User className="h-4 w-4 text-gray-400" />
            <span>{complaint.submittedBy}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="h-4 w-4 text-gray-400" />
            <span className="capitalize">{complaint.priority} प्राथमिकता</span>
          </div>
          <div className="flex items-center space-x-2">
            <User className="h-4 w-4 text-gray-400" />
            <span>{complaint.assignedTo}</span>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          शिकायत की प्रगति
        </h3>
        <div className="space-y-4">
          {complaint.timeline.map((event, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-medium">
                {index + 1}
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">{event.message}</p>
                <p className="text-sm text-gray-500">
                  {new Date(event.date).toLocaleDateString('hi-IN')} को
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Resolution Verification (if status is resolved) */}
      {complaint.status === 'resolved' && verificationStatus === 'pending' && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-6">
          <h3 className="text-lg font-semibold text-green-900 mb-4">
            समाधान की पुष्टि करें
          </h3>
          <p className="text-green-800 mb-6">
            कृपया बताएं कि क्या आपकी समस्या का समाधान हो गया है?
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => handleVerification('verified')}
              className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-colors"
            >
              <CheckCircle className="h-5 w-5" />
              <span>हां, ठीक हो गया</span>
            </button>
            <button
              onClick={() => handleVerification('not_fixed')}
              className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors"
            >
              <XCircle className="h-5 w-5" />
              <span>नहीं, अभी भी समस्या है</span>
            </button>
          </div>
        </div>
      )}

      {/* Verification Feedback */}
      {verificationStatus === 'verified' && (
        <div className="bg-green-100 border border-green-300 rounded-xl p-6 mb-6">
          <div className="flex items-center space-x-2 mb-2">
            <CheckCircle className="h-6 w-6 text-green-600" />
            <h3 className="text-lg font-semibold text-green-900">
              धन्यवाद!
            </h3>
          </div>
          <p className="text-green-800">
            आपकी फीडबैक दर्ज की गई है। समाधान की पुष्टि हो गई है।
          </p>
        </div>
      )}

      {verificationStatus === 'not_fixed' && (
        <div className="bg-red-100 border border-red-300 rounded-xl p-6 mb-6">
          <div className="flex items-center space-x-2 mb-2">
            <XCircle className="h-6 w-6 text-red-600" />
            <h3 className="text-lg font-semibold text-red-900">
              फीडबैक प्राप्त हुई
            </h3>
          </div>
          <p className="text-red-800 mb-4">
            आपकी शिकायत फिर से खोली गई है और उच्च अधिकारी को भेजी गई है।
          </p>
          <button className="flex items-center space-x-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-medium transition-colors">
            <Camera className="h-4 w-4" />
            <span>फोटो अपलोड करें</span>
          </button>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button className="flex-1 px-6 py-3 border border-orange-300 text-orange-700 rounded-lg font-medium hover:bg-orange-50 transition-colors">
          शेयर करें
        </button>
        <button className="flex-1 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-medium transition-colors">
          रिपोर्ट डाउनलोड करें
        </button>
      </div>

      {/* Help Section */}
      <div className="mt-8 bg-orange-50 border border-orange-200 rounded-xl p-6">
        <h3 className="font-semibold text-orange-900 mb-2">
          मदद चाहिए?
        </h3>
        <p className="text-orange-800 text-sm mb-4">
          यदि आपको कोई समस्या है या अधिक जानकारी चाहिए, तो हमसे संपर्क करें।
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

export default ComplaintDetail;