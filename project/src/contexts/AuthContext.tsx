import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  phone: string;
  name?: string;
  role: 'citizen' | 'authority';
}

interface AuthContextType {
  user: User | null;
  login: (phone: string, otp: string) => Promise<boolean>;
  logout: () => void;
  sendOTP: (phone: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('tareeka_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const sendOTP = async (phone: string): Promise<boolean> => {
    // Simulate OTP sending
    await new Promise(resolve => setTimeout(resolve, 1000));
    return true;
  };

  const login = async (phone: string, otp: string): Promise<boolean> => {
    // Simulate OTP verification
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (otp === '1234') {
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        phone,
        role: phone.startsWith('9999') ? 'authority' : 'citizen'
      };
      setUser(newUser);
      localStorage.setItem('tareeka_user', JSON.stringify(newUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('tareeka_user');
  };

  const value: AuthContextType = {
    user,
    login,
    logout,
    sendOTP,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};