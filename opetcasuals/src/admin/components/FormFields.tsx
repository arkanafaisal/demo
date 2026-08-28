import React from 'react';
import { triggerAuth, getSessionToken } from '../utils/authTrigger';

export const InputField = ({ 
  label, value, onChange, placeholder, type = "text", required, minLength, maxLength, hint
}: { 
  label?: string, value: string | number, onChange: (val: string) => void, placeholder?: string, type?: string, required?: boolean, minLength?: number, maxLength?: number, hint?: string 
}) => (
  <div>
    {label && (
      <label className="block text-sm font-medium text-slate-400 mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
    )}
    <input 
      type={type}
      value={value !== undefined ? value : ''} 
      onChange={(e) => onChange(e.target.value)}
      required={required}
      minLength={minLength}
      maxLength={maxLength}
      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all placeholder:text-slate-600"
      placeholder={placeholder || label}
    />
    {hint && <p className="text-xs text-slate-500 mt-2">{hint}</p>}
  </div>
);

export const TextAreaField = ({ 
  label, value, onChange, placeholder, rows = 3, hint, required, minLength, maxLength 
}: { 
  label: string, value: string, onChange: (val: string) => void, placeholder?: string, rows?: number, hint?: string, required?: boolean, minLength?: number, maxLength?: number 
}) => (
  <div>
    <label className="block text-sm font-medium text-slate-400 mb-1.5">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <textarea 
      value={value !== undefined ? value : ''} 
      onChange={(e) => onChange(e.target.value)}
      rows={rows}
      required={required}
      minLength={minLength}
      maxLength={maxLength}
      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all placeholder:text-slate-600"
      placeholder={placeholder || label}
    />
    {hint && <p className="text-xs text-slate-500 mt-2">{hint}</p>}
  </div>
);

export const SelectField = ({ label, value, onChange, options, hint }: { label: string, value: string, onChange: (val: string) => void, options: {value: string, label: string}[], hint?: string }) => (
  <div>
    <label className="block text-sm font-medium text-slate-400 mb-1.5">{label}</label>
    <select 
      value={value} 
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
    {hint && <p className="text-xs text-slate-500 mt-2">{hint}</p>}
  </div>
);

export const ImageUploadField = ({
  label, value, onChange, required, hint
}: {
  label: string, value: string, onChange: (val: string) => void, placeholder?: string, required?: boolean, hint?: string
}) => {
  const [isUploading, setIsUploading] = React.useState(false);
  const [error, setError] = React.useState('');
  const API_URL = import.meta.env['VITE_API_URL'] || '';

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('File must be an image (PNG, JPG, WEBP, etc.)');
      return;
    }

    setIsUploading(true);
    setError('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const token = getSessionToken();
      const res = await fetch(`${API_URL}/api/upload`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });
      
      if (res.status === 401 || res.status === 403) {
        setIsUploading(false);
        triggerAuth(() => handleUpload(e));
        return;
      }

      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Upload failed');
      
      onChange(json.url);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-slate-400 mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      
      <div className="flex flex-col gap-3">
        {value ? (
          <div className="flex flex-col gap-2">
            <span className="text-xs text-slate-500 font-mono truncate bg-slate-900 px-2 py-1 rounded-md border border-slate-800 self-start max-w-[200px]">
              {value.split('/').pop()}
            </span>
            <div className="relative w-full max-w-[200px] aspect-video bg-black rounded-lg overflow-hidden border border-slate-700 group">
              <img src={value.startsWith('http') ? value : `${API_URL}${value}`} alt="Preview" className="w-full h-full object-contain" />
              <button 
                type="button"
                onClick={() => onChange('')} 
                className="absolute top-2 right-2 bg-red-600/80 hover:bg-red-600 text-white w-6 h-6 flex items-center justify-center rounded-md text-xs font-bold transition-all opacity-0 group-hover:opacity-100"
                title="Remove Image"
              >
                ✕
              </button>
            </div>
          </div>
        ) : null}

        <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full">
          <label className={`cursor-pointer inline-flex items-center justify-center px-3 py-2 sm:px-4 sm:py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}`}>
            {isUploading ? 'Uploading...' : (value ? 'Replace' : 'Select Image')}
            <input 
              type="file" 
              accept="image/*"
              onChange={handleUpload}
              disabled={isUploading}
              className="hidden"
            />
          </label>
          {value && (
            <button
              type="button"
              onClick={() => onChange('')}
              disabled={isUploading}
              className={`cursor-pointer inline-flex items-center justify-center px-3 py-2 sm:px-4 sm:py-2 bg-slate-800 hover:bg-red-600 text-slate-300 hover:text-white text-xs sm:text-sm font-semibold rounded-xl transition-colors border border-slate-700 hover:border-red-600 whitespace-nowrap ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              Remove
            </button>
          )}
        </div>
        {error && <p className="text-xs text-red-500">{error}</p>}
      </div>
      {hint && <p className="text-xs text-slate-500 mt-2">{hint}</p>}
    </div>
  );
};

export const ArrayField = ({ 
  title, 
  items, 
  onChange, 
  emptyItem, 
  renderItem, 
  getItemTitle,
  hint,
  hideDelete 
}: { 
  title: string, 
  items: any[], 
  onChange: (newItems: any[]) => void, 
  emptyItem?: any,
  renderItem: (item: any, idx: number, updateItem: (newItem: any) => void) => React.ReactNode, 
  getItemTitle?: (item: any, idx: number) => string,
  hint?: string,
  maxItems?: number,
  hideDelete?: boolean
}) => {
  const [openItems, setOpenItems] = React.useState<Record<number, boolean>>({});
  const [isReordering, setIsReordering] = React.useState(false);

  const toggleItem = (idx: number) => {
    setOpenItems(prev => prev[idx] ? {} : { [idx]: true });
  };

  const moveItem = (idx: number, direction: 'up' | 'down') => {
    if (direction === 'up' && idx === 0) return;
    if (direction === 'down' && idx === items.length - 1) return;
    
    const newList = [...items];
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    [newList[idx], newList[targetIdx]] = [newList[targetIdx], newList[idx]];
    
    setOpenItems(prev => {
      const newOpen = { ...prev };
      const temp = newOpen[idx];
      newOpen[idx] = newOpen[targetIdx] ?? false;
      newOpen[targetIdx] = temp ?? false;
      return newOpen;
    });

    onChange(newList);
  };

  return (
    <div className="bg-slate-800/30 p-4 rounded-xl border border-slate-700/50 space-y-4">
      <div className="flex justify-between items-center">
        <h4 className="text-sm font-semibold text-slate-300">{title}</h4>
        {items.length > 1 && (
          <button 
            type="button"
            onClick={() => {
              if (!isReordering) {
                setOpenItems({});
              }
              setIsReordering(!isReordering);
            }}
            className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition-all ${isReordering ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/50 shadow-[0_0_10px_rgba(99,102,241,0.2)]' : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-slate-200 hover:bg-slate-800'}`}
          >
            {isReordering ? 'Done Reordering' : 'Reorder'}
          </button>
        )}
      </div>
      {hint && <p className="text-xs text-slate-400">{hint}</p>}
      
      <div className="space-y-3">
        {items.map((item, idx) => (
          <div key={idx} className={`rounded-lg border overflow-hidden transition-all duration-300 ${openItems[idx] ? 'border-indigo-500/50 bg-slate-800/40 shadow-[0_0_15px_rgba(99,102,241,0.1)]' : 'border-slate-700/50 bg-slate-900/50'}`}>
            {/* Header Area */}
            <div 
              className="flex justify-between items-center p-3 cursor-pointer hover:bg-slate-800/80 transition-colors"
              onClick={() => toggleItem(idx)}
            >
              <div className="flex items-center">
                <div className="text-sm font-medium text-slate-300">
                  { (getItemTitle && getItemTitle(item, idx)) || `Item ${idx + 1}` }
                </div>
              </div>
              
              <div className="flex items-center">
                {!hideDelete && (
                  <button 
                    type="button" 
                    onClick={(e) => {
                      e.stopPropagation();
                      const newList = [...items];
                      newList.splice(idx, 1);
                      onChange(newList);
                    }}
                    className={`p-1.5 text-red-400 hover:text-red-300 hover:bg-red-500/20 rounded transition-all duration-200 mr-2 ${openItems[idx] ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
                    title="Delete"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                )}

                {isReordering && (
                  <div className="flex ml-2">
                    <button 
                      type="button"
                      disabled={idx === 0}
                      onClick={(e) => { e.stopPropagation(); moveItem(idx, 'up'); }}
                      className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded-l disabled:opacity-30 disabled:hover:bg-transparent disabled:cursor-not-allowed transition-colors"
                      title="Move Up"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                      </svg>
                    </button>
                    <button 
                      type="button"
                      disabled={idx === items.length - 1}
                      onClick={(e) => { e.stopPropagation(); moveItem(idx, 'down'); }}
                      className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded-r disabled:opacity-30 disabled:hover:bg-transparent disabled:cursor-not-allowed transition-colors"
                      title="Move Down"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>
            </div>
            
            {/* Content Area */}
            {openItems[idx] && (
              <div className="p-4 border-t border-slate-700/50 space-y-3 bg-slate-900/30">
                {renderItem(item, idx, (newItem) => {
                  const newList = [...items];
                  newList[idx] = newItem;
                  onChange(newList);
                })}
              </div>
            )}
          </div>
        ))}
      </div>
      
      <button
        type="button"
        onClick={() => {
          const newItem = typeof emptyItem === 'object' && emptyItem !== null 
            ? { ...emptyItem, _tempId: items.length + 1 } 
            : emptyItem;
          onChange([...items, newItem]);
          setOpenItems({ [items.length]: true });
        }}
        className="w-full mt-2 py-3 rounded-lg border-2 border-dashed border-slate-700 text-slate-400 hover:text-white hover:border-indigo-500 hover:bg-indigo-500/10 transition-all font-medium text-sm"
      >
        + Add Item
      </button>
    </div>
  );
}


