import React, { useState, useRef } from 'react';
import { Camera, MapPin, Type, Send } from 'lucide-react';
import VoiceRecorder from '../components/VoiceRecorder';
import { useLanguage } from '../contexts/LanguageContext';
import { useOffline } from '../contexts/OfflineContext';

const SubmitComplaint: React.FC = () => {
  const [step, setStep] = useState(1);
  const [complaintData, setComplaintData] = useState({
    title: '',
    description: '',
    category: '',
    priority: 'medium',
    location: '',
    photos: [] as File[],
    audioRecording: null as Blob | null
  });
  const [loading, setLoading] = useState(false);
  const { translate, speakText } = useLanguage();
  const { isOnline } = useOffline();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const categories = [
    { id: 'road', label: 'सड़क की समस्या', icon: '🛣️' },
    { id: 'water', label: 'पानी की समस्या', icon: '💧' },
    { id: 'electricity', label: 'बिजली की समस्या', icon: '⚡' },
    { id: 'sanitation', label: 'सफाई की समस्या', icon: '🧹' },
    { id: 'healthcare', label: 'स्वास्थ्य सेवा', icon: '🏥' },
    { id: 'other', label: 'अन्य', icon: '📋' }
  ];

  const handleVoiceRecording = (audioBlob: Blob, transcript?: string) => {
    setComplaintData(prev => ({
      ...prev,
      audioRecording: audioBlob,
      description: transcript || prev.description
    }));
    speakText('आवाज रिकॉर्डिंग सफल');
    if (step === 1) setStep(2);
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setComplaintData(prev => ({
      ...prev,
      photos: [...prev.photos, ...files].slice(0, 3) // Max 3 photos
    }));
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setComplaintData(prev => ({
            ...prev,
            location: `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`
          }));
          speakText('स्थान मिल गया');
        },
        (error) => {
          console.error('Error getting location:', error);
          speakText('स्थान नहीं मिल सका');
        }
      );
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    speakText('शिकायत सबमिट हो रही है');

    try {
      const complaint = {
        ...complaintData,
        id: Math.random().toString(36).substr(2, 9),
        status: 'pending',
        date: new Date().toISOString(),
        timestamp: Date.now()
      };

      if (isOnline) {
        // In a real app, submit to server
        await new Promise(resolve => setTimeout(resolve, 2000));
        speakText('शिकायत सफलतापूर्वक सबमिट हुई');
      } else {
        // Store offline
        const pendingComplaints = JSON.parse(
          localStorage.getItem('tareeka_pending_complaints') || '[]'
        );
        pendingComplaints.push(complaint);
        localStorage.setItem('tareeka_pending_complaints', JSON.stringify(pendingComplaints));
        speakText('शिकायत ऑफलाइन सेव हुई');
      }

      // Reset form
      setComplaintData({
        title: '',
        description: '',
        category: '',
        priority: 'medium',
        location: '',
        photos: [],
        audioRecording: null
      });
      setStep(1);
    } catch (error) {
      speakText('शिकायत सबमिट करने में समस्या हुई');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Progress Indicator */}
      <div className="flex items-center justify-between mb-8">
        {[1, 2, 3, 4].map((stepNumber) => (
          <div key={stepNumber} className="flex items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
              step >= stepNumber 
                ? 'bg-orange-500 text-white' 
                : 'bg-gray-200 text-gray-500'
            }`}>
              {stepNumber}
            </div>
            {stepNumber < 4 && (
              <div className={`w-12 h-1 ${
                step > stepNumber ? 'bg-orange-500' : 'bg-gray-200'
              }`} />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Voice Recording or Category */}
      {step === 1 && (
        <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            अपनी शिकायत दर्ज करें
          </h2>
          <p className="text-gray-600 mb-8">
            माइक दबाकर अपनी शिकायत बोलें या श्रेणी चुनें
          </p>

          <VoiceRecorder onRecordingComplete={handleVoiceRecording} className="mb-8" />

          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold mb-4">या श्रेणी चुनें</h3>
            <div className="grid grid-cols-2 gap-4">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => {
                    setComplaintData(prev => ({ ...prev, category: category.id }));
                    setStep(2);
                  }}
                  className="p-4 border border-gray-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-colors"
                >
                  <div className="text-2xl mb-2">{category.icon}</div>
                  <div className="text-sm font-medium">{category.label}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Details */}
      {step === 2 && (
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            शिकायत का विवरण
          </h2>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                शिकायत का शीर्षक
              </label>
              <input
                type="text"
                value={complaintData.title}
                onChange={(e) => setComplaintData(prev => ({ ...prev, title: e.target.value }))}
                placeholder="संक्षेप में शिकायत बताएं"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                विस्तार से बताएं
              </label>
              <textarea
                value={complaintData.description}
                onChange={(e) => setComplaintData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="अपनी समस्या का पूरा विवरण दें"
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                प्राथमिकता
              </label>
              <select
                value={complaintData.priority}
                onChange={(e) => setComplaintData(prev => ({ ...prev, priority: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              >
                <option value="low">कम</option>
                <option value="medium">सामान्य</option>
                <option value="high">अधिक</option>
              </select>
            </div>
          </div>

          <div className="flex space-x-4 mt-8">
            <button
              onClick={() => setStep(1)}
              className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              पीछे
            </button>
            <button
              onClick={() => setStep(3)}
              disabled={!complaintData.title.trim()}
              className="flex-1 py-3 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 text-white rounded-lg font-medium transition-colors"
            >
              आगे
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Location & Photos */}
      {step === 3 && (
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            स्थान और फोटो
          </h2>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                स्थान
              </label>
              <div className="flex space-x-3">
                <input
                  type="text"
                  value={complaintData.location}
                  onChange={(e) => setComplaintData(prev => ({ ...prev, location: e.target.value }))}
                  placeholder="स्थान का नाम या पता"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                />
                <button
                  onClick={getCurrentLocation}
                  className="px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
                >
                  <MapPin className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                फोटो (वैकल्पिक, अधिकतम 3)
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handlePhotoUpload}
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-8 border-2 border-dashed border-gray-300 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-colors flex flex-col items-center"
              >
                <Camera className="h-8 w-8 text-gray-400 mb-2" />
                <span className="text-gray-600">फोटो अपलोड करें</span>
              </button>
              
              {complaintData.photos.length > 0 && (
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {complaintData.photos.map((photo, index) => (
                    <div key={index} className="relative">
                      <img
                        src={URL.createObjectURL(photo)}
                        alt={`Photo ${index + 1}`}
                        className="w-full h-20 object-cover rounded-lg"
                      />
                      <button
                        onClick={() => setComplaintData(prev => ({
                          ...prev,
                          photos: prev.photos.filter((_, i) => i !== index)
                        }))}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-xs"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex space-x-4 mt-8">
            <button
              onClick={() => setStep(2)}
              className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              पीछे
            </button>
            <button
              onClick={() => setStep(4)}
              className="flex-1 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-medium transition-colors"
            >
              आगे
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Review & Submit */}
      {step === 4 && (
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            समीक्षा और सबमिट
          </h2>

          <div className="space-y-4 mb-8">
            <div className="p-4 bg-gray-50 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-2">शिकायत का शीर्षक</h3>
              <p className="text-gray-700">{complaintData.title}</p>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-2">विवरण</h3>
              <p className="text-gray-700">{complaintData.description}</p>
            </div>

            {complaintData.location && (
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-medium text-gray-900 mb-2">स्थान</h3>
                <p className="text-gray-700">{complaintData.location}</p>
              </div>
            )}

            {!isOnline && (
              <div className="p-4 bg-yellow-100 border border-yellow-300 rounded-lg">
                <p className="text-yellow-800 text-sm">
                  ⚠️ आप ऑफलाइन हैं। शिकायत स्थानीय रूप से सेव होगी और इंटरनेट मिलने पर अपलोड होगी।
                </p>
              </div>
            )}
          </div>

          <div className="flex space-x-4">
            <button
              onClick={() => setStep(3)}
              className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              पीछे
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="flex-1 py-3 bg-green-500 hover:bg-green-600 disabled:bg-gray-300 text-white rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
            >
              <Send className="h-5 w-5" />
              <span>{loading ? 'सबमिट हो रही है...' : 'शिकायत सबमिट करें'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubmitComplaint;