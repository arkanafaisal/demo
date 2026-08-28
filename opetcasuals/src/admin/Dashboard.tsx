import { useState, useEffect } from 'react';
import { AdminHeader } from './AdminHeader';
import { AdminSidebar } from './AdminSidebar';
import { AdminMain } from './AdminMain';
import { triggerAuth, getSessionToken } from './utils/authTrigger';
import { PORTFOLIO_CONTENT } from '../constants/content';

const DEFAULT_ADMIN_DATA = {
  intro: {
    fullName: PORTFOLIO_CONTENT.hero.fullName || '',
    role: PORTFOLIO_CONTENT.hero.role || '',
    description: PORTFOLIO_CONTENT.hero.description || '',
    ctaSecondaryLink: PORTFOLIO_CONTENT.hero.ctaSecondaryLink || '',
    statusText: (PORTFOLIO_CONTENT.hero as any).statusText || ''
  },
  projects: PORTFOLIO_CONTENT.projects || [],
  services: PORTFOLIO_CONTENT.services || [],
  skills: PORTFOLIO_CONTENT.skills || { zone1: [], zone2: [], zone3: [] },
  about: PORTFOLIO_CONTENT.about || {},
  contact: PORTFOLIO_CONTENT.contact || {}
};

const EMPTY_SECTION_DATA: Record<string, any> = {
  intro: { fullName: '', role: '', description: '', ctaSecondaryLink: '', statusText: '' },
  projects: [],
  services: [],
  skills: { zone1Title: '', zone1: [], zone2Title: '', zone2: [], zone3Title: '', zone3: [] },
  about: { imageUrl: '', imageRatio: 'portrait', description: '', education: [], experience: [] },
  contact: { socialLinks: { email: '', linkedin: '', github: '', instagram: '', whatsapp: '' } }
};

interface DashboardProps {
  token?: string;
  onLogout: () => void;
  setToken?: (newToken: string, expiresAt: number) => void;
}

const VALID_SECTIONS = ['intro', 'projects', 'services', 'about', 'contact'];

const getSectionFromHash = () => {
  const hash = window.location.hash.replace('#', '');
  return VALID_SECTIONS.includes(hash) ? hash : 'intro';
};

export function Dashboard({ onLogout }: DashboardProps) {
  const [data, setData] = useState<any>(null);
  const [backendData, setBackendData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const [activeSection, setActiveSection] = useState(getSectionFromHash());

  useEffect(() => {
    const handleHashChange = () => {
      setActiveSection(getSectionFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSectionChange = (section: string) => {
    setActiveSection(section);
    window.location.hash = section;
  };
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [modalDialog, setModalDialog] = useState<{
    title: string;
    message: string;
    buttons: { label: string; onClick: () => void; style: 'primary' | 'secondary' | 'danger' }[];
  } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const API_URL = import.meta.env['VITE_API_URL'] || '';
        const res = await fetch(`${API_URL}/api/content`);
        if (!res.ok) {
          if (res.status === 404) {
            const draft = localStorage.getItem('cms_draft');
            let parsedDraft = null;
            if (draft) {
              try { parsedDraft = JSON.parse(draft); } catch (e) {}
            }
            const fallbackData = (parsedDraft && Object.keys(parsedDraft).length > 0) ? parsedDraft : EMPTY_SECTION_DATA;
            setBackendData(EMPTY_SECTION_DATA);
            setData(fallbackData);
            return;
          }
          throw new Error('Failed to fetch data');
        }
        const json = await res.json();
        setBackendData(json);
        
        const draft = localStorage.getItem('cms_draft');
        if (draft) {
          setData(JSON.parse(draft));
        } else {
          setData(json);
        }
      } catch (err: any) {
        const draft = localStorage.getItem('cms_draft');
        let parsedDraft = null;
        if (draft) {
          try { parsedDraft = JSON.parse(draft); } catch (e) {}
        }
        const fallbackData = (parsedDraft && Object.keys(parsedDraft).length > 0) ? parsedDraft : EMPTY_SECTION_DATA;
        setBackendData(EMPTY_SECTION_DATA);
        setData(fallbackData);

        setError('Koneksi sistem terputus');
        setModalDialog({
          title: 'Koneksi Terputus',
          message: 'Gagal mengambil data dari sistem. Input kosong bila tidak ada draf perubahan lokal.',
          buttons: [
            { label: 'Lanjutkan', onClick: () => setModalDialog(null), style: 'primary' },
            { label: 'Coba Lagi', onClick: () => window.location.reload(), style: 'secondary' }
          ]
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleDataChange = (newData: any) => {
    setData(newData);
    localStorage.setItem('cms_draft', JSON.stringify(newData));
  };

  const handleDiscard = () => {
    setModalDialog({
      title: 'Batalkan Perubahan?',
      message: 'Yakin ingin membatalkan perubahan ini? Formulir dikembalikan ke versi database.',
      buttons: [
        { label: 'Kembali', onClick: () => setModalDialog(null), style: 'secondary' },
        { 
          label: 'Ya, Batalkan', 
          onClick: async () => {
            setModalDialog(null);
            const API_URL = import.meta.env['VITE_API_URL'] || '';
            try {
              const res = await fetch(`${API_URL}/api/content`);
              if (!res.ok) throw new Error('Fetch failed');
              const json = await res.json();
              
              setBackendData(json);
              const revertedData = {
                ...data,
                [activeSection]: json?.[activeSection] || DEFAULT_ADMIN_DATA[activeSection as keyof typeof DEFAULT_ADMIN_DATA]
              };
              if (activeSection === 'services') {
                revertedData.skills = json?.skills || DEFAULT_ADMIN_DATA.skills;
              }
              setData(revertedData);
              localStorage.setItem('cms_draft', JSON.stringify(revertedData));
              setModalDialog(null);
              showToast('Perubahan berhasil dibatalkan', 'success');
            } catch (err) {
              setModalDialog({
                title: 'Kosongkan Isi Formulir?',
                message: 'Gagal terhubung ke penyimpanan utama. Ingin mengosongkan semua input di sini?',
                buttons: [
                  { label: 'Kembali', onClick: () => setModalDialog(null), style: 'secondary' },
                  {
                    label: 'Ya, Kosongkan',
                    onClick: () => {
                      const emptyData = {
                        ...data,
                        [activeSection]: EMPTY_SECTION_DATA[activeSection] || {}
                      };
                      const emptyBackend = {
                        ...backendData,
                        [activeSection]: EMPTY_SECTION_DATA[activeSection] || {}
                      };
                      if (activeSection === 'services') {
                        emptyData['skills'] = EMPTY_SECTION_DATA['skills'];
                        emptyBackend['skills'] = EMPTY_SECTION_DATA['skills'];
                      }
                      setData(emptyData);
                      setBackendData(emptyBackend);
                      localStorage.setItem('cms_draft', JSON.stringify(emptyData));
                      setModalDialog(null);
                      showToast('Formulir berhasil dikosongkan', 'success');
                    },
                    style: 'danger'
                  }
                ]
              });
            }
          }, 
          style: 'danger' 
        }
      ]
    });
  };

  let activeSectionData = data?.[activeSection];
  let activeBackendData = backendData?.[activeSection];
  
  if (activeSection === 'services') {
    activeSectionData = { services: data?.services, skills: data?.skills };
    activeBackendData = { services: backendData?.services, skills: backendData?.skills };
  }

  const hasChanges = JSON.stringify(activeSectionData) !== JSON.stringify(activeBackendData);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const API_URL = import.meta.env['VITE_API_URL'] || '';
      
      const saveSection = async (section: string, payload: any) => {
        const res = await fetch(`${API_URL}/api/content/${section}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${getSessionToken()}`
          },
          body: JSON.stringify(payload)
        });
        if (res.status === 401 || res.status === 403) {
          throw new Error('AUTH_ERROR');
        }
        if (!res.ok) {
          const errJson = await res.json().catch(() => ({}));
          throw new Error(errJson.error || `Failed to save ${section}`);
        }
      };

      if (activeSection === 'services') {
        await Promise.all([
          saveSection('services', data.services),
          saveSection('skills', data.skills)
        ]);
        setBackendData((prev: any) => ({
          ...prev,
          services: data.services,
          skills: data.skills
        }));
      } else {
        await saveSection(activeSection, data[activeSection]);
        setBackendData((prev: any) => ({
          ...prev,
          [activeSection]: data[activeSection]
        }));
      }
      
      showToast('Berhasil disimpan', 'success');
      setModalDialog({
        title: 'Berhasil Disimpan!',
        message: 'Perubahan pada bagian ini disimpan. Tampilan web kini sudah baru.',
        buttons: [
          { label: 'OK', onClick: () => setModalDialog(null), style: 'primary' }
        ]
      });
    } catch (err: any) {
      if (err.message === 'AUTH_ERROR') {
        setIsSaving(false);
        triggerAuth(() => handleSave());
        return;
      }
      showToast('Gagal menyimpan', 'error');
      setModalDialog({
        title: 'Gagal Menyimpan',
        message: 'Koneksi ke sistem utama terputus. Semua perubahan tetap aman, tersimpan lokal.',
        buttons: [
          { label: 'Tutup', onClick: () => setModalDialog(null), style: 'secondary' }
        ]
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 flex flex-col md:flex-row overflow-hidden bg-slate-950 text-slate-200">
      <AdminHeader 
        isSidebarOpen={isSidebarOpen} 
        setIsSidebarOpen={setIsSidebarOpen} 
      />
      
      <AdminSidebar 
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        activeSection={activeSection}
        setActiveSection={handleSectionChange}
        onLogout={onLogout}
      />

      <AdminMain 
        data={data}
        setData={handleDataChange}
        loading={loading}
        error={error}
        activeSection={activeSection}
        onSave={handleSave}
        isSaving={isSaving}
        hasChanges={hasChanges}
        onDiscard={handleDiscard}
      />
      
      {modalDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 md:p-8 shadow-2xl flex flex-col text-center">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-3 tracking-tight">
              {modalDialog.title}
            </h3>
            <p className="text-sm md:text-base text-slate-400 leading-relaxed mb-6">
              {modalDialog.message}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 w-full mt-2">
              {modalDialog.buttons.map((btn, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={btn.onClick}
                  className={`cursor-pointer flex-1 px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                    btn.style === 'primary' 
                      ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20' 
                      : btn.style === 'danger'
                      ? 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-500/20'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className={`fixed top-6 right-6 p-3 px-4 rounded-lg shadow-2xl border flex items-center gap-2 z-[100] animate-in slide-in-from-top-5 fade-in duration-300 ${
          toast.type === 'success' 
            ? 'bg-emerald-950 border-emerald-500/50 text-emerald-400' 
            : 'bg-red-950 border-red-500/50 text-red-400'
        }`}>
          {toast.type === 'success' ? (
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
          ) : (
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          )}
          <span className="font-medium text-sm">{toast.message}</span>
        </div>
      )}
    </div>
  );
}
