import React, { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Square, Play } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface VoiceRecorderProps {
  onRecordingComplete: (audioBlob: Blob, transcript?: string) => void;
  className?: string;
}

const VoiceRecorder: React.FC<VoiceRecorderProps> = ({ onRecordingComplete, className }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const { currentLanguage, translate, speakText } = useLanguage();

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      const chunks: BlobPart[] = [];
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/wav' });
        setAudioBlob(blob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);
      
      speakText('रिकॉर्डिंग शुरू');

      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } catch (error) {
      console.error('Error accessing microphone:', error);
      speakText('माइक्रोफोन एक्सेस नहीं मिल सका');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      speakText('रिकॉर्डिंग बंद');
    }
  };

  const submitRecording = () => {
    if (audioBlob) {
      onRecordingComplete(audioBlob);
      setAudioBlob(null);
      setRecordingTime(0);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  return (
    <div className={`flex flex-col items-center space-y-4 ${className}`}>
      {!isRecording && !audioBlob && (
        <button
          onClick={startRecording}
          className="w-24 h-24 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center shadow-lg transition-all transform hover:scale-105 active:scale-95"
        >
          <Mic className="h-10 w-10" />
        </button>
      )}

      {isRecording && (
        <div className="flex flex-col items-center space-y-4">
          <div className="w-24 h-24 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg animate-pulse">
            <MicOff className="h-10 w-10" />
          </div>
          <div className="text-center">
            <p className="text-lg font-medium text-gray-700">{formatTime(recordingTime)}</p>
            <p className="text-sm text-gray-500">रिकॉर्ड हो रहा है...</p>
          </div>
          <button
            onClick={stopRecording}
            className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors"
          >
            <Square className="h-5 w-5 inline mr-2" />
            रिकॉर्डिंग बंद करें
          </button>
        </div>
      )}

      {audioBlob && (
        <div className="flex flex-col items-center space-y-4">
          <div className="text-center">
            <p className="text-lg font-medium text-gray-700">रिकॉर्डिंग तैयार है</p>
            <p className="text-sm text-gray-500">{formatTime(recordingTime)} की रिकॉर्डिंग</p>
          </div>
          <div className="flex space-x-4">
            <button
              onClick={() => setAudioBlob(null)}
              className="px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors"
            >
              फिर से रिकॉर्ड करें
            </button>
            <button
              onClick={submitRecording}
              className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-colors"
            >
              सबमिट करें
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VoiceRecorder;