import { useState, useEffect } from 'react';
import { Login } from './Login';
import { Dashboard } from './Dashboard';
import { api } from '../utils/mockApi';
import { Loader2 } from 'lucide-react';

export function AdminApp() {
  const [authStatus, setAuthStatus] = useState<'loading' | 'authenticated' | 'unauthenticated'>('loading');

  useEffect(() => {
    const verifySession = async () => {
      try {
        const response = await api('verify');
        if (response.success) {
          setAuthStatus('authenticated');
        } else {
          setAuthStatus('unauthenticated');
        }
      } catch (err) {
        setAuthStatus('unauthenticated');
      }
    };

    verifySession();
  }, []);

  if (authStatus === 'loading') {
    return (
      <div className="min-h-[100svh] w-full bg-slate-950 text-white font-sans flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
      </div>
    );
  }

  if (authStatus === 'unauthenticated') {
    return <Login onLoginSuccess={() => setAuthStatus('authenticated')} />;
  }

  return (
    <Dashboard
      onLogout={() => {
        setAuthStatus('unauthenticated');
        window.location.hash = '';
        window.history.replaceState({}, '', import.meta.env.BASE_URL);
      }}
    />
  );
}
