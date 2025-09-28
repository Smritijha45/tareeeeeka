import React, { useState } from 'react';
import { Phone, Key } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

const Login: React.FC = () => {
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { sendOTP, login } = useAuth();
  const { translate, speakText } = useLanguage();

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const success = await sendOTP(phone);
      if (success) {
        setStep('otp');
        speakText('OTP भेजा गया है');
      } else {
        setError('फोन नंबर भेजने में समस्या हुई');
      }
    } catch (err) {
      setError('कुछ गलत हुआ है');
    } finally {
      setLoading(false);
    }
  };

  const handleOTPSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const success = await login(phone, otp);
      if (success) {
        speakText('सफलतापूर्वक लॉग इन हो गए');
      } else {
        setError('गलत OTP है');
        speakText('गलत OTP है');
      }
    } catch (err) {
      setError('लॉग इन करने में समस्या हुई');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-orange-600 mb-2">
            {translate('app.title')}
          </h1>
          <p className="text-gray-600">
            {step === 'phone' ? 'अपना फोन नंबर डालें' : 'OTP डालें'}
          </p>
        </div>

        {step === 'phone' && (
          <form onSubmit={handlePhoneSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                मोबाइल नंबर
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10 अंकों का मोबाइल नंबर"
                  className="w-full pl-10 pr-4 py-4 border border-gray-300 rounded-lg text-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  maxLength={10}
                  required
                />
              </div>
            </div>
            
            <button
              type="submit"
              disabled={loading || phone.length !== 10}
              className="w-full py-4 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 text-white text-lg font-semibold rounded-lg transition-colors"
            >
              {loading ? translate('common.loading') : 'OTP भेजें'}
            </button>
          </form>
        )}

        {step === 'otp' && (
          <form onSubmit={handleOTPSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                OTP डालें
              </label>
              <p className="text-sm text-gray-600 mb-4">
                {phone} पर भेजा गया OTP डालें
              </p>
              <div className="relative">
                <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="4 अंकों का OTP"
                  className="w-full pl-10 pr-4 py-4 border border-gray-300 rounded-lg text-lg text-center focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  maxLength={4}
                  required
                />
              </div>
            </div>
            
            <div className="flex space-x-4">
              <button
                type="button"
                onClick={() => setStep('phone')}
                className="flex-1 py-4 border border-gray-300 text-gray-700 text-lg font-semibold rounded-lg hover:bg-gray-50 transition-colors"
              >
                वापस जाएं
              </button>
              <button
                type="submit"
                disabled={loading || otp.length !== 4}
                className="flex-1 py-4 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 text-white text-lg font-semibold rounded-lg transition-colors"
              >
                {loading ? translate('common.loading') : 'लॉग इन करें'}
              </button>
            </div>
          </form>
        )}

        {error && (
          <div className="mt-4 p-4 bg-red-100 border border-red-300 text-red-700 rounded-lg text-center">
            {error}
          </div>
        )}

        <div className="mt-8 text-center text-sm text-gray-500">
          <p>डेमो के लिए OTP: <strong>1234</strong></p>
          <p className="mt-1">अथॉरिटी लॉगिन के लिए: 9999XXXXXX</p>
        </div>
      </div>
    </div>
  );
};

export default Login;