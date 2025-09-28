import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface OfflineContextType {
  isOnline: boolean;
  pendingSyncCount: number;
  syncData: () => Promise<void>;
}

const OfflineContext = createContext<OfflineContextType | undefined>(undefined);

export const useOffline = () => {
  const context = useContext(OfflineContext);
  if (!context) {
    throw new Error('useOffline must be used within an OfflineProvider');
  }
  return context;
};

interface OfflineProviderProps {
  children: ReactNode;
}

export const OfflineProvider: React.FC<OfflineProviderProps> = ({ children }) => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [pendingSyncCount, setPendingSyncCount] = useState(0);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Check for pending sync items
    const checkPendingSync = () => {
      const pendingComplaints = JSON.parse(localStorage.getItem('tareeka_pending_complaints') || '[]');
      setPendingSyncCount(pendingComplaints.length);
    };

    checkPendingSync();
    const interval = setInterval(checkPendingSync, 5000);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      clearInterval(interval);
    };
  }, []);

  const syncData = async () => {
    if (!isOnline) return;

    const pendingComplaints = JSON.parse(localStorage.getItem('tareeka_pending_complaints') || '[]');
    
    // Simulate syncing each complaint
    for (const complaint of pendingComplaints) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      // In a real app, you would make API calls here
    }

    // Clear pending complaints after successful sync
    localStorage.setItem('tareeka_pending_complaints', '[]');
    setPendingSyncCount(0);
  };

  const value: OfflineContextType = {
    isOnline,
    pendingSyncCount,
    syncData,
  };

  return (
    <OfflineContext.Provider value={value}>
      {children}
    </OfflineContext.Provider>
  );
};