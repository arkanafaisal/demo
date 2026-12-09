import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { api } from '../utils/mockApi';
import { Loader2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast, Toaster } from 'sonner';

interface LoginProps {
  onLoginSuccess: () => void;
}

export function Login({ onLoginSuccess }: LoginProps) {
  const { t } = useTranslation();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('demo1234');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) return;

    setIsLoading(true);

    try {
      const response = await api('login', {
        method: 'POST',
        data: { username: username.trim(), password: password.trim() }
      });

      if (response.success) {
        onLoginSuccess();
      } else {
        toast.error(t(response.message));
      }
    } catch (err: any) {
      toast.error(t('api.error.network'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[100svh] w-full bg-muted/20 text-foreground font-sans flex items-center justify-center p-4 selection:bg-primary/30">
      <Toaster 
        theme="system" 
        position="top-center"
        toastOptions={{
          classNames: {
            success: '!bg-primary !text-primary-foreground !border-primary',
            error: '!bg-destructive !text-destructive-foreground !border-destructive'
          }
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-sm"
      >
        <div className="bg-background border border-border rounded-xl p-8 shadow-sm">
          <div className="flex flex-col items-center mb-8 text-center">
            <h1 className="text-2xl font-extrabold tracking-tight">{t('admin.login.title')}</h1>
            <p className="text-muted-foreground text-sm mt-1">{t('admin.login.subtitle')}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-semibold tracking-tight ml-1">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={isLoading}
                autoFocus
                className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all disabled:opacity-50"
                placeholder="Masukkan username..."
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold tracking-tight ml-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
                className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all disabled:opacity-50"
                placeholder="Masukkan password..."
              />
            </div>

            <button
              type="submit"
              disabled={isLoading || !username.trim() || !password.trim()}
              className="w-full mt-6 bg-primary text-primary-foreground font-semibold rounded-lg py-2.5 px-4 flex items-center justify-center transition-all hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <span>{t('admin.login.submit')}</span>
                  <ArrowRight className="w-4 h-4 ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </>
              )}
            </button>
          </form>
        </div>
        
        <p className="text-center text-muted-foreground text-xs mt-6">
          &copy; {new Date().getFullYear()} Opet Casuals. All rights reserved.
        </p>
      </motion.div>
    </div>
  );
}
