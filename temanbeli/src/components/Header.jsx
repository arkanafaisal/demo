import { useState, useEffect, useRef } from "react";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { appData } from "../data/app";
import LogoIcon from "./LogoIcon";
import Badge from "./Badge";
import { toast } from "sonner";
import { api } from "../services/api";
import AuthModal from "./AuthModal";
import { loginManualSchema } from "../validations/authValidation";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const mobileMenuRef = useRef(null);
  const toggleBtnRef = useRef(null);

  const { user, login, logout } = useAuth();
  const currentPath = window.location.hash.replace(/^#/, '') || '/';

  useEffect(() => {
    const handleOpenAuth = () => {
      setIsLoginModalOpen(true);
    };
    window.addEventListener("open-auth-modal", handleOpenAuth);
    return () => window.removeEventListener("open-auth-modal", handleOpenAuth);
  }, []);

  const handleGoogleSuccess = async (credentialResponse) => {
    // Memanggil endpoint login backend asli dengan token dari Google
    const res = await api.auth.login({ credential: credentialResponse.credential });

    if (res.success) {
      // Jika sukses di backend (cookies di set), kita fetch profil ulang
      const profileRes = await api.user.getProfile();
      if (profileRes.success && profileRes.payload) {
        login(profileRes.payload);
        localStorage.setItem("last_greeting", new Date().getTime().toString());
        if (res.message) toast.success(res.message);
      }
    } else {
      if (res.message) toast.error(res.message);
    }
  };

  const handleGoogleError = () => {
    toast.error("Gagal terhubung ke layanan Google.");
  };

  const handleManualLogin = async (email, password) => {
    const result = loginManualSchema.safeParse({ email, password });
    if (!result.success) {
      toast.error(result.error.issues[0].message);
      return;
    }

    const res = await api.auth.loginManual({ email, password });
    if (res.success) {
      const profileRes = await api.user.getProfile();
      if (profileRes.success && profileRes.payload) {
        login(profileRes.payload);
        localStorage.setItem("last_greeting", new Date().getTime().toString());
        const roleLabel = profileRes.payload.role === 'ADMIN' ? 'Admin ' : '';
        toast.success(`Selamat datang kembali, ${roleLabel}${profileRes.payload.name}!`);
        setIsLoginModalOpen(false);
      }
    } else {
      toast.error(res.message);
    }
  };

  const executeLogout = async () => {
    // Memanggil endpoint logout backend
    await api.auth.logout();
    logout();
    toast.info("Anda telah keluar dari sesi.");
  }

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        isMobileMenuOpen &&
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target) &&
        toggleBtnRef.current &&
        !toggleBtnRef.current.contains(event.target)
      ) {
        setIsMobileMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setIsDarkMode(true);
    }
  };

  const isActive = (path) => {
    if (path === '/') return currentPath === '/' || currentPath === '/index.html';
    return currentPath.startsWith(path);
  };

  const getDesktopClass = (path) => isActive(path)
    ? "text-primary-text transition font-bold"
    : "hover:text-primary-text transition";

  const getMobileClass = (path) => isActive(path)
    ? "px-4 py-3 bg-primary-base text-text-inverted font-bold shadow-md shadow-primary-glow transition-all"
    : "px-4 py-3 text-text-base hover:bg-bg-subtle hover:text-primary-text transition-all";

  return (
    <>
      <div
        className="sticky top-0 z-50 w-full bg-bg-glass backdrop-blur-md border-b border-border-subtle shadow-sm"
        id="header-wrapper"
      >
        <header
          id="main-header"
          className="max-w-6xl h-16 mx-auto px-5 sm:px-8 flex items-center justify-between"
        >
          <a href="#/" className="flex items-center gap-2.5 font-extrabold text-xl lg:text-2xl tracking-tight text-primary-text">
            <LogoIcon className="w-7 h-7 sm:w-8 sm:h-8 text-primary-base -translate-y-0.5" />
            <span>
              <span className="text-primary-text">{appData.brand.nameHighlight}</span>
              <span className="text-text-heading">{appData.brand.nameNormal}</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 lg:gap-8 text-base font-medium text-text-muted">
            {appData.header.navLinks.map((link) => (
              <a key={link.path} href={link.path} className={getDesktopClass(link.path)}>
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="cursor-pointer p-2 rounded-xl text-text-muted hover:text-primary-text active:scale-95 transition"
              aria-label="Toggle Theme"
              title={isDarkMode ? "Ganti ke Mode Terang" : "Ganti ke Mode Gelap"}
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5 sm:w-6 sm:h-6" />
              ) : (
                <Moon className="w-5 h-5 sm:w-6 sm:h-6" />
              )}
            </button>

            <div className="hidden lg:block">
              {user.isLoggedIn ? (
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-start leading-tight">
                    <span className="text-sm lg:text-base font-bold text-text-base">
                      {appData.header.auth.greetingPrefix} {user.name}
                    </span>
                    <Badge className="text-[8px] mt-0.5 shadow-sm">{appData.header.auth.verifiedBadge}</Badge>
                  </div>
                  <div className="flex flex-col gap-1 items-end">
                    {user.role === 'ADMIN' && (
                      <a href="#/admin" className="text-xs lg:text-sm text-primary-base font-bold hover:underline">
                        Buka Panel Admin
                      </a>
                    )}
                    <button onClick={executeLogout} className="cursor-pointer text-xs lg:text-sm text-danger-text hover:underline" title="Keluar dari sesi saat ini">{appData.header.auth.logoutButton}</button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setIsLoginModalOpen(true)}
                  className="bg-primary-base hover:bg-primary-hover text-text-inverted px-5 py-2 rounded-xl font-bold transition shadow-md shadow-primary-glow text-sm lg:text-base cursor-pointer"
                >
                  {appData.header.auth.loginButton}
                </button>
              )}
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              ref={toggleBtnRef}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden cursor-pointer p-2 rounded-xl text-text-base hover:text-primary-text focus:outline-none active:scale-95 transition"
              aria-label="Open Menu"
              title={isMobileMenuOpen ? "Tutup Menu" : "Buka Menu"}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </header>
      </div>

      {/* Mobile & Tablet Drawer Menu */}
      {isMobileMenuOpen && (
        <div ref={mobileMenuRef} className="fixed right-0 top-16 w-48 bg-bg-glass backdrop-blur-xl border-l border-b border-border-base rounded-bl-3xl z-40 lg:hidden shadow-2xl transition-all duration-300">
          <nav className="flex flex-col gap-0 text-base font-semibold text-text-base">
            {appData.header.navLinks.map((link) => (
              <a key={link.path} href={link.path} className={getMobileClass(link.path)}>
                {link.label}
              </a>
            ))}

            <div className="flex flex-col gap-3 p-3 pt-2">
              {user.isLoggedIn ? (
                <button onClick={executeLogout} className="cursor-pointer w-full text-center bg-danger-base hover:bg-danger-hover text-text-inverted font-semibold py-3 rounded-xl shadow-md transition" title="Keluar dari sesi saat ini">
                  {appData.header.auth.logoutButton}
                </button>
              ) : (
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsLoginModalOpen(true);
                  }}
                  className="w-full bg-primary-base hover:bg-primary-hover text-text-inverted font-bold py-3 rounded-xl shadow-md shadow-primary-glow transition mt-2 cursor-pointer"
                >
                  {appData.header.auth.loginButton}
                </button>
              )}
            </div>
          </nav>
        </div>
      )}

      {/* Login Modal */}
      <AuthModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onSuccess={(res) => {
          setIsLoginModalOpen(false);
          handleGoogleSuccess(res);
        }}
        onError={handleGoogleError}
        onManualLogin={handleManualLogin}
        isDarkMode={isDarkMode}
      />

    </>
  );
}
