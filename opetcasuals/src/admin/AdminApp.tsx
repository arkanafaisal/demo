import { useState, useEffect } from 'react';
import { Login } from './Login';
import { Dashboard } from './Dashboard';
import { setAuthListener, setSessionToken } from './utils/authTrigger';
import type { RetryCallback } from './utils/authTrigger';

export function AdminApp() {
  const [token, setToken] = useState<string | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [retryAction, setRetryAction] = useState<RetryCallback | null>(null);

  useEffect(() => {
    setAuthListener((retry) => {
      setRetryAction(() => retry);
      setShowAuthModal(true);
    });
  }, []);

  const handleLoginSuccess = (newToken: string, _expiresAt: number) => {
    setSessionToken(newToken);
    setToken(newToken);
  };

  const handleLogout = () => {
    setSessionToken(null);
    setToken(null);
  };

  return (
    <div className="min-h-[100svh] w-full bg-slate-950 text-white font-sans">
      <Dashboard token={token || ''} onLogout={handleLogout} setToken={handleLoginSuccess} />
      {showAuthModal && (
        <Login 
          onLoginSuccess={(newToken, exp) => {
            handleLoginSuccess(newToken, exp);
            setShowAuthModal(false);
            if (retryAction) retryAction();
          }} 
          onCancel={() => {
            setShowAuthModal(false);
            setRetryAction(null);
          }}
        />
      )}
    </div>
  );
}
