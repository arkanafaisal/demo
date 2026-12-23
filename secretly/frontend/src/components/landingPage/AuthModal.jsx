{/*__DESIGN_SYSTEM__={"primary":"rose-500","secondary":"zinc-900","radius":"rounded-3xl","shadow":"shadow-2xl","spacing":"generous","font":"Inter","tone":"playful social","darkMode":"media (system preference)","stack":"react+vite+tailwindcss v4"}__*/}
import React, { useState, useEffect } from 'react';
import { X, Loader2, ArrowLeft, CheckCircle2, Mail } from 'lucide-react';
import { toast } from 'sonner';
import { SecretlyIcon } from '../common/SecretlyLogo';
import api, { navigate } from '../../utils/api';
import useTranslation from '../../hooks/useTranslation';
import { validateAuthInput, assembleErrorMessage } from '../../utils/validator';

export default function AuthModal({ isOpen, onClose, type, setType }) {
  const { t } = useTranslation();
  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showForgotBtn, setShowForgotBtn] = useState(false);

  // Membersihkan modal hanya ketika modal baru dibuka (tidak menghapus input saat toggle mode)
  useEffect(() => {
    if (isOpen) {
      setUsername('');
      setPassword('');
      setConfirmPassword('');
      setEmail('');
      setShowForgotBtn(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const isLogin = type === 'login';

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Otomatis menutup virtual keyboard di layar mobile dan tablet saat submit
    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }

    // Validasi frontend yang mengembalikan objek terstruktur ({ field, type, limit }), lalu dirakit di frontend
    const validationError = validateAuthInput({ type, username, password, confirmPassword, email });
    if (validationError) {
      toast.error(assembleErrorMessage(validationError, t));
      return;
    }

    setIsLoading(true);
    
    // Alur Submission Berdasarkan Mode
    if (type === 'forgot') {
      const { response, result } = await api.users.forgotPassword({ email });
      if (response.ok && result.success) {
        toast.success(t('resetEmailSent') || 'Tautan reset telah dikirim ke email Anda!');
        setType('forgotSuccess');
      } else {
        toast.error(assembleErrorMessage(result.message, t, response.status, t('failedSendResetLink') || 'Gagal mengirim tautan reset.'));
      }
    } else {
      // Payload ke backend: dipilah dari frontend berdasarkan ada atau tidaknya @
      let payload = { username: username.trim(), password };
      if (isLogin) {
        if (username.includes('@')) {
          payload = { email: username.trim(), password };
        }
      }

      try {
        const { response, result } = isLogin 
          ? await api.auth.login(payload)
          : await api.auth.register(payload);

        if (response.ok && result.success) {
          if (result.data) {
            localStorage.setItem('accessToken', result.data);
          }
          setUsername('');
          setPassword('');
          setConfirmPassword('');
          onClose();
          toast.success(isLogin ? (t('loginSuccess') || "Berhasil masuk ke akun!") : (t('registerSuccess') || "Akun berhasil dibuat!"));
          navigate('/dashboard'); 
        } else {
          toast.error(assembleErrorMessage(result.message, t, response.status, isLogin ? t('loginFailed') : t('registerFailed')));
          if (isLogin) {
            setShowForgotBtn(true);
          }
        }
      } catch (error) {
        console.error("Auth Error:", error);
        toast.error(t('connectionError') || "Terjadi kesalahan koneksi.");
      }
    }
    
    setIsLoading(false);
  };

  // 1. Tampilan mode "Forgot Success"
  if (type === 'forgotSuccess') {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-zinc-900/40 dark:bg-black/60 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
        <div className="relative w-full max-w-sm bg-white dark:bg-zinc-900 rounded-[26px] shadow-2xl p-6 md:p-7 animate-in zoom-in-95 duration-200 transition-colors border border-zinc-100 dark:border-zinc-800 text-center">
          
          <div className="w-12 h-12 bg-green-100 dark:bg-green-900/40 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-6 h-6 text-green-500" />
          </div>
          <h2 className="text-xl font-black text-zinc-900 dark:text-white mb-2">{t('checkYourEmail')}</h2>
          <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400 font-medium mb-6 leading-relaxed">
            {t('checkEmailDesc')}
          </p>
          <button 
            onClick={() => {
              setType('login');
              setShowForgotBtn(false); 
            }}
            className="w-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 py-2.5 md:py-3 rounded-xl text-sm md:text-base font-bold hover:bg-zinc-800 dark:hover:bg-white transition-colors"
          >
            {t('backToLogin')}
          </button>

        </div>
      </div>
    );
  }

  // 2. Tampilan mode "Forgot Form"
  if (type === 'forgot') {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-zinc-900/40 dark:bg-black/60 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
        <div className="relative w-full max-w-sm bg-white dark:bg-zinc-900 rounded-[26px] shadow-2xl p-6 md:p-7 animate-in slide-in-from-right-4 duration-300 transition-colors border border-zinc-100 dark:border-zinc-800">
          
          <button 
            onClick={() => { setType('login'); }}
            className="flex items-center gap-1.5 text-xs md:text-sm font-bold text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white mb-4 transition-colors w-max"
          >
            <ArrowLeft className="w-4 h-4" /> {t('backToLogin')}
          </button>
          
          <h2 className="text-xl font-black text-zinc-900 dark:text-white mb-1.5">{t('resetPassModalTitle')}</h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium mb-4 leading-relaxed">
            {t('resetPassModalDesc')}
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div>
              <label className="text-xs md:text-sm font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5 mb-1.5 ml-1">
                <Mail className="w-3.5 h-3.5 text-zinc-400" /> {t('emailAddress')}
              </label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('emailPlaceholder')}
                required
                disabled={isLoading}
                className="w-full bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700/80 text-zinc-900 dark:text-zinc-100 rounded-xl px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-rose-500/20 dark:focus:ring-rose-500/40 focus:border-rose-500 transition-colors disabled:opacity-50"
              />
            </div>
            <button 
              type="submit"
              disabled={isLoading || !email}
              className="w-full bg-gradient-to-r from-rose-500 via-pink-500 to-orange-500 text-white font-black text-sm md:text-base py-3 rounded-xl shadow-[0_6px_16px_rgba(244,63,94,0.3)] hover:shadow-[0_6px_24px_rgba(244,63,94,0.5)] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed mt-1"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : t('sendResetLinkBtn')}
            </button>
          </form>

        </div>
      </div>
    );
  }

  // 3. Tampilan Bawaan: Login & Signup Form
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4">
      <div className="absolute inset-0 bg-zinc-900/40 dark:bg-black/60 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      <div className="relative w-full max-w-[350px] sm:max-w-[380px] bg-white dark:bg-zinc-900 rounded-[26px] shadow-2xl p-5 sm:p-6 animate-in fade-in zoom-in-95 duration-200 transition-colors border border-zinc-100 dark:border-zinc-800">
        <button onClick={onClose} disabled={isLoading} className="absolute top-5 right-5 p-1.5 text-zinc-400 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors">
          <X className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
        </button>

        <div className="text-center mb-5 pt-2">
          <div className="flex justify-center mb-2.5">
            <SecretlyIcon className="w-9 h-9 sm:w-10 sm:h-10" shadow="shadow-md" />
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white tracking-tight transition-colors">
            {isLogin ? t('authWelcome') : t('authGetLink')}
          </h2>
        </div>

        <form className="flex flex-col" onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="block text-xs sm:text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1 ml-1 transition-colors">
              {isLogin ? t('authLoginIdentifierLabel') : t('authUsernameLabel')}
            </label>
            <div className="relative">
              {!isLogin && (
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500 font-bold text-sm">@</span>
              )}
              <input 
                type="text" placeholder={isLogin ? "username / email" : "username"} value={username} onChange={(e) => setUsername(e.target.value)} required disabled={isLoading}
                className={`w-full bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700/80 text-zinc-900 dark:text-zinc-100 rounded-xl ${!isLogin ? 'pl-8 pr-3.5' : 'px-3.5'} py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-rose-500/20 dark:focus:ring-rose-500/40 focus:border-rose-500 transition-all disabled:opacity-50`}
              />
            </div>
          </div>
          
          <div>
            <label className="block text-xs sm:text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1 ml-1 transition-colors">{t('authPasswordLabel')}</label>
            <input 
              type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required disabled={isLoading}
              className="w-full bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700/80 text-zinc-900 dark:text-zinc-100 rounded-xl px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-rose-500/20 dark:focus:ring-rose-500/40 focus:border-rose-500 transition-all disabled:opacity-50"
            />

            {/* UI Lupa Kata Sandi: Selalu tampil saat berada di mode Login */}
            {isLogin && (
              <div className="flex justify-end mt-1.5 animate-in fade-in duration-300">
                <button 
                  type="button"
                  onClick={() => { setType('forgot'); }}
                  className="text-xs sm:text-sm font-bold text-zinc-500 hover:text-rose-500 dark:text-zinc-400 dark:hover:text-rose-400 transition-colors"
                >
                  {t('forgotPasswordPrompt')}
                </button>
              </div>
            )}
          </div>

          <div className={`grid transition-[grid-template-rows] ease-in-out ${
            !isLogin 
              ? 'grid-rows-[1fr] duration-300 delay-0' 
              : 'grid-rows-[0fr] duration-300 delay-150 pointer-events-none'
          }`}>
            <div className="overflow-hidden">
              <div className={`pt-3 transition-opacity ease-in-out ${
                !isLogin 
                  ? 'opacity-100 duration-200 delay-300' 
                  : 'opacity-0 duration-150 delay-0'
              }`}>
                <label className="block text-xs sm:text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1 ml-1 transition-colors">
                  {t('authConfirmPasswordLabel')}
                </label>
                <input 
                  type="password" placeholder="••••••••" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required={!isLogin} disabled={isLoading || isLogin} tabIndex={isLogin ? -1 : 0}
                  className="w-full bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700/80 text-zinc-900 dark:text-zinc-100 rounded-xl px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-rose-500/20 dark:focus:ring-rose-500/40 focus:border-rose-500 transition-all disabled:opacity-50"
                />
              </div>
            </div>
          </div>

          <button type="submit" disabled={isLoading || !username || !password || (!isLogin && !confirmPassword)} className="w-full bg-gradient-to-r from-rose-500 via-pink-500 to-orange-500 text-white font-black text-sm sm:text-base py-3 rounded-xl shadow-[0_6px_16px_rgba(244,63,94,0.3)] dark:shadow-[0_6px_16px_rgba(244,63,94,0.1)] hover:shadow-[0_6px_24px_rgba(244,63,94,0.5)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 mt-4 flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none">
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <span>{isLogin ? t('authLoginBtn') : t('authCreateBtn')}</span>}
          </button>
        </form>

        <div className="mt-4 flex items-center justify-center space-x-1 text-xs sm:text-sm font-bold text-zinc-500 dark:text-zinc-400">
          <span>{isLogin ? t('authNoAccount') : t('authHasAccount')}</span>
          <button 
            type="button" 
            onClick={() => { 
              setType(isLogin ? 'signup' : 'login'); 
              setShowForgotBtn(false); 
            }} 
            disabled={isLoading} 
            className="text-rose-500 hover:text-rose-600 dark:text-rose-400 dark:hover:text-rose-300 font-bold transition-colors disabled:opacity-50 whitespace-nowrap focus:outline-none"
          >
            {isLogin ? t('authSignupAction') : t('authLoginAction')}
          </button>
        </div>
      </div>
    </div>
  );
}