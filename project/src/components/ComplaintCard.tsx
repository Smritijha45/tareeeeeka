import React from 'react';
import { Calendar, MapPin, Clock } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export interface Complaint {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'inprogress' | 'resolved' | 'escalated';
  date: string;
  location?: string;
  priority?: 'low' | 'medium' | 'high';
}

interface ComplaintCardProps {
  complaint: Complaint;
  onClick?: () => void;
}

const ComplaintCard: React.FC<ComplaintCardProps> = ({ complaint, onClick }) => {
  const { translate } = useLanguage();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'inprogress': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'resolved': return 'bg-green-100 text-green-800 border-green-200';
      case 'escalated': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 text-lg mb-1">
            {complaint.title}
          </h3>
          {complaint.priority && (
            <div className="flex items-center space-x-2 mb-2">
              <div className={`w-2 h-2 rounded-full ${getPriorityColor(complaint.priority)}`}></div>
              <span className="text-xs text-gray-500 uppercase font-medium">
                {complaint.priority} प्राथमिकता
              </span>
            </div>
          )}
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(complaint.status)}`}>
          {translate(`status.${complaint.status}`)}
        </span>
      </div>
      
      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
        {complaint.description}
      </p>
      
      <div className="flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <Calendar className="h-3 w-3" />
            <span>{new Date(complaint.date).toLocaleDateString('hi-IN')}</span>
          </div>
          {complaint.location && (
            <div className="flex items-center space-x-1">
              <MapPin className="h-3 w-3" />
              <span className="truncate max-w-20">{complaint.location}</span>
            </div>
          )}
        </div>
        <div className="flex items-center space-x-1">
          <Clock className="h-3 w-3" />
          <span>ID: {complaint.id.slice(-6).toUpperCase()}</span>
        </div>
      </div>
    </div>
  );
};

export default ComplaintCard;