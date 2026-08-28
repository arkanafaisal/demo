import { SectionForm } from './forms/SectionForm';

interface AdminMainProps {
  data: any;
  setData: (data: any) => void;
  loading: boolean;
  error: string;
  activeSection: string;
  onSave: () => void;
  isSaving: boolean;
  hasChanges: boolean;
  onDiscard: () => void;
}

const SECTIONS = [
  { id: 'intro', label: 'Intro' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' }
];

const DEFAULT_SCHEMAS: Record<string, any> = {
  intro: { role: '', description: '', ctaSecondaryLink: '', statusText: '' },
  projects: [],
  services: [],
  skills: { zone1: [], zone2: [], zone3: [] },
  about: { imageUrl: '', imageRatio: 'portrait', description: '', education: [], experience: [] },
  contact: { socialLinks: { email: '', linkedin: '', github: '', instagram: '' } }
};

const getPreviewData = (sectionId: string, fullData: any) => {
  if (sectionId === 'services') {
    const srvData = Array.isArray(fullData?.services) && fullData.services.length > 0 ? fullData.services : [];
    const sklData = { ...DEFAULT_SCHEMAS['skills'], ...(fullData?.['skills'] || {}) };
    return {
      services: srvData,
      skills: sklData
    };
  }

  const schema = DEFAULT_SCHEMAS[sectionId];
  const currentData = fullData?.[sectionId];
  
  if (!schema) return currentData || {};
  if (Array.isArray(schema)) return Array.isArray(currentData) && currentData.length > 0 ? currentData : [];
  
  if (sectionId === 'contact') {
    return { socialLinks: { ...schema.socialLinks, ...(currentData?.socialLinks || {}) } };
  }
  return { ...schema, ...(currentData || {}) };
};

export function AdminMain({ data, setData, loading, activeSection, onSave, isSaving, hasChanges, onDiscard }: AdminMainProps) {
  const currentSectionLabel = SECTIONS.find(s => s.id === activeSection)?.label || activeSection;

  return (
    <form 
      onSubmit={(e) => { e.preventDefault(); onSave(); }} 
      className="flex-1 w-full overflow-y-auto bg-slate-950 flex flex-col"
    >
      <header className="sticky top-0 z-20 flex justify-between items-center bg-slate-950/80 backdrop-blur-md p-4! sm:p-6! md:p-8! border-b border-slate-800 shadow-sm">
        <h1 className="text-xl md:text-2xl font-bold text-white truncate mr-2">{currentSectionLabel}</h1>
        <div className="flex items-center gap-3">
          {hasChanges && (
            <button 
              type="button"
              onClick={onDiscard}
              disabled={isSaving}
              className="bg-red-600 hover:bg-red-500 text-white px-3 py-2 rounded-lg font-bold transition-all text-xs md:text-sm whitespace-nowrap shadow-lg shadow-red-500/20"
            >
              Discard
            </button>
          )}
          <button 
            type="submit"
            disabled={isSaving || !hasChanges}
            className={`px-3 py-2 md:px-4 md:py-2 rounded-lg font-medium transition-all text-xs md:text-sm whitespace-nowrap shrink-0 ${
              hasChanges 
                ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20' 
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
          >
            {isSaving ? 'Saving...' : (hasChanges ? 'Save Changes' : 'Saved')}
          </button>
        </div>
      </header>

      <div className="p-4! sm:p-6! md:p-8! pt-2! sm:pt-2! md:pt-4!">

      {loading ? (
        <div className="animate-pulse space-y-6">
          <div className="h-14 bg-slate-800 rounded-xl w-full"></div>
          <div className="h-32 bg-slate-800 rounded-xl w-full"></div>
          <div className="h-14 bg-slate-800 rounded-xl w-3/4"></div>
        </div>
      ) : (
        <div className="space-y-8">
          <SectionForm 
            sectionId={activeSection} 
            data={data} 
            onChange={setData} 
          />
          
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4! sm:p-6! shadow-xl w-full overflow-hidden mt-12">
            <h3 className="text-lg md:text-xl font-semibold mb-4 text-white">Raw JSON Preview ({currentSectionLabel})</h3>
            <div className="bg-slate-950 p-3! sm:p-4! rounded-xl overflow-x-auto border border-slate-800">
              <pre className="text-xs sm:text-sm text-green-400 whitespace-pre-wrap break-words">
                {JSON.stringify(getPreviewData(activeSection, data), null, 2)}
              </pre>
            </div>
          </div>
        </div>
      )}
      </div>
    </form>
  );
}
