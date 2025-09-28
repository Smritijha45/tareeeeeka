import React, { useEffect, useState } from 'react';
import { Wifi, WifiOff, Upload } from 'lucide-react';
import { useOffline } from '../contexts/OfflineContext';
import { useLanguage } from '../contexts/LanguageContext';

const OfflineIndicator: React.FC = () => {
  const { isOnline, pendingSyncCount, syncData } = useOffline();
  const { translate } = useLanguage();
  const [syncing, setSyncing] = useState(false);

  const handleSync = async () => {
    setSyncing(true);
    try {
      await syncData();
    } finally {
      setSyncing(false);
    }
  };

  if (isOnline && pendingSyncCount === 0) return null;

  return (
    <div className={`w-full px-4 py-2 text-sm font-medium flex items-center justify-center space-x-2 ${
      !isOnline ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
    }`}>
      {!isOnline ? (
        <>
          <WifiOff className="h-4 w-4" />
          <span>ऑफ़लाइन मोड</span>
        </>
      ) : (
        <>
          <Upload className={`h-4 w-4 ${syncing ? 'animate-spin' : ''}`} />
          <span>{pendingSyncCount} {translate('common.pending_sync')}</span>
          <button
            onClick={handleSync}
            disabled={syncing}
            className="ml-2 px-2 py-1 bg-yellow-200 text-yellow-900 rounded text-xs hover:bg-yellow-300 transition-colors"
          >
            {syncing ? translate('common.syncing') : 'सिंक करें'}
          </button>
        </>
      )}
    </div>
  );
};

export default OfflineIndicator;