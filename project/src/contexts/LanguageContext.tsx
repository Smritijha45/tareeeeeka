import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Language {
  code: string;
  name: string;
  nativeName: string;
}

export const SUPPORTED_LANGUAGES: Language[] = [
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
];

interface Translations {
  [key: string]: {
    [languageCode: string]: string;
  };
}

const translations: Translations = {
  'app.title': {
    hi: 'तारीका',
    en: 'Tareeka',
    bn: 'তারিকা',
    te: 'తారీకా',
    ta: 'தரீகா',
    gu: 'તારીકા',
    kn: 'ತಾರೀಕಾ',
    ml: 'താരീക്ക',
    mr: 'तारीका',
    pa: 'ਤਾਰੀਕਾ'
  },
  'nav.home': {
    hi: 'मुख्य',
    en: 'Home',
    bn: 'হোম',
    te: 'హోమ్',
    ta: 'முகப்பு',
    gu: 'હોમ',
    kn: 'ಮನೆ',
    ml: 'ഹോം',
    mr: 'होम',
    pa: 'ਘਰ'
  },
  'nav.submit': {
    hi: 'शिकायत दर्ज करें',
    en: 'Submit',
    bn: 'জমা দিন',
    te: 'సబ్మిట్',
    ta: 'சமர்ப்பிக்கவும்',
    gu: 'સબમિટ',
    kn: 'ಸಲ್ಲಿಸಿ',
    ml: 'സമർപ്പിക്കുക',
    mr: 'सबमिट',
    pa: 'ਸਬਮਿਟ'
  },
  'nav.track': {
    hi: 'ट्रैक करें',
    en: 'Track',
    bn: 'ট্র্যাক',
    te: 'ట్రాక్',
    ta: 'கண்காணிக்கவும்',
    gu: 'ટ્રેક',
    kn: 'ಟ್ರ್ಯಾಕ್',
    ml: 'ട്രാക്ക്',
    mr: 'ट्रॅक',
    pa: 'ਟਰੈਕ'
  },
  'nav.profile': {
    hi: 'प्रोफाइल',
    en: 'Profile',
    bn: 'প্রোফাইল',
    te: 'ప్రొఫైల్',
    ta: 'சுயவிவரம்',
    gu: 'પ્રોફાઇલ',
    kn: 'ಪ್ರೊಫೈಲ್',
    ml: 'പ്രൊഫൈൽ',
    mr: 'प्रोफाइल',
    pa: 'ਪ੍ਰੋਫਾਈਲ'
  },
  'common.loading': {
    hi: 'लोड हो रहा है...',
    en: 'Loading...',
    bn: 'লোড হচ্ছে...',
    te: 'లోడ్ అవుతోంది...',
    ta: 'ஏற்றுகிறது...',
    gu: 'લોડ થઈ રહ્યું છે...',
    kn: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
    ml: 'ലോഡിങ്...',
    mr: 'लोड होत आहे...',
    pa: 'ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...'
  },
  'status.pending': {
    hi: 'लंबित',
    en: 'Pending',
    bn: 'অপেক্ষমান',
    te: 'వేచి ఉంది',
    ta: 'நிலுவையில்',
    gu: 'બાકી',
    kn: 'ಬಾಕಿ',
    ml: 'കാത്തിരിക്കുന്നു',
    mr: 'प्रलंबित',
    pa: 'ਲੰਬਿਤ'
  },
  'status.inprogress': {
    hi: 'प्रगति में',
    en: 'In Progress',
    bn: 'চলমান',
    te: 'పురోగతిలో',
    ta: 'முன்னேற்றத்தில்',
    gu: 'પ્રગતિમાં',
    kn: 'ಪ್ರಗತಿಯಲ್ಲಿ',
    ml: 'പുരോഗതിയിൽ',
    mr: 'प्रगतीत',
    pa: 'ਤਰੱਕੀ ਵਿੱਚ'
  },
  'status.resolved': {
    hi: 'हल हो गया',
    en: 'Resolved',
    bn: 'সমাধান',
    te: 'పరిష్కరించబడింది',
    ta: 'தீர்க்கப்பட்டது',
    gu: 'હલ',
    kn: 'ಪರಿಹಾರ',
    ml: 'പരിഹരിച്ചു',
    mr: 'निराकरण',
    pa: 'ਹੱਲ'
  },
  'status.escalated': {
    hi: 'बढ़ाया गया',
    en: 'Escalated',
    bn: 'বৃদ্ধি',
    te: 'పెంచబడింది',
    ta: 'அதிகரிக்கப்பட்டது',
    gu: 'વધાર્યો',
    kn: 'ಹೆಚ್ಚಿಸಲಾಗಿದೆ',
    ml: 'വർധിപ്പിച്ചു',
    mr: 'वाढविले',
    pa: 'ਵਧਾਇਆ'
  }
};

interface LanguageContextType {
  currentLanguage: Language;
  setLanguage: (language: Language) => void;
  translate: (key: string) => string;
  speakText: (text: string) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>(SUPPORTED_LANGUAGES[0]);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('tareeka_language');
    if (savedLanguage) {
      const language = SUPPORTED_LANGUAGES.find(lang => lang.code === savedLanguage);
      if (language) {
        setCurrentLanguage(language);
      }
    }
  }, []);

  const setLanguage = (language: Language) => {
    setCurrentLanguage(language);
    localStorage.setItem('tareeka_language', language.code);
  };

  const translate = (key: string): string => {
    const translation = translations[key];
    if (!translation) return key;
    return translation[currentLanguage.code] || translation['hi'] || key;
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = currentLanguage.code + '-IN';
      speechSynthesis.speak(utterance);
    }
  };

  const value: LanguageContextType = {
    currentLanguage,
    setLanguage,
    translate,
    speakText,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};