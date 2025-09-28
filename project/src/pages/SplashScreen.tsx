import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const SplashScreen: React.FC = () => {
  const { translate } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-400 via-orange-500 to-yellow-500 flex items-center justify-center">
      <div className="text-center text-white">
        <div className="mb-8">
          <h1 className="text-6xl font-bold mb-4 animate-pulse">
            {translate('app.title')}
          </h1>
          <p className="text-xl opacity-90">
            नागरिक शिकायत प्रबंधन
          </p>
        </div>
        <div className="animate-spin w-12 h-12 border-4 border-white border-t-transparent rounded-full mx-auto"></div>
      </div>
    </div>
  );
};

export default SplashScreen;