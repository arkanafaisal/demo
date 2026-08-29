import { motion } from 'framer-motion';
import { useState } from 'react';
import { Pencil, Save, X } from 'lucide-react';

interface HeroSectionProps {
  title: string;
  subtitle: string;
  isAdminMode?: boolean;
  onSave?: (title: string, subtitle: string) => void;
}

export function HeroSection({ title, subtitle, isAdminMode, onSave }: HeroSectionProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempTitle, setTempTitle] = useState('');
  const [tempSubtitle, setTempSubtitle] = useState('');

  const handleEditClick = () => {
    setTempTitle(title);
    setTempSubtitle(subtitle);
    setIsEditing(true);
  };

  const handleSave = () => {
    if (onSave) {
      onSave(tempTitle, tempSubtitle);
    }
    setIsEditing(false);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`md:text-center md:py-4 ${isAdminMode ? 'relative group inline-block mx-auto w-full md:w-auto' : ''}`}
    >
      {isEditing && isAdminMode ? (
        <div className="relative z-10 w-full flex flex-col">
          <input
            type="text"
            value={tempTitle}
            onChange={(e) => setTempTitle(e.target.value)}
            className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight bg-transparent outline-none w-full p-0 m-0 border-b border-dashed border-primary/50 focus:border-primary/100 placeholder:text-muted-foreground/30 md:text-center"
            autoFocus
          />
          <textarea
            value={tempSubtitle}
            onChange={(e) => setTempSubtitle(e.target.value)}
            rows={3}
            className="text-muted-foreground mt-1 md:text-lg md:mt-3 max-w-xl w-full md:mx-auto bg-transparent outline-none p-0 border-b border-dashed border-primary/50 focus:border-primary/100 resize-none placeholder:text-muted-foreground/30 md:text-center"
          />
          <div className="flex justify-start md:justify-center gap-3 mt-6">
            <button 
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 rounded-xl font-semibold border border-border hover:bg-muted transition-colors flex items-center gap-2 text-sm"
            >
              <X className="w-4 h-4" /> Batal
            </button>
            <button 
              onClick={handleSave}
              className="px-4 py-2 rounded-xl font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center gap-2 shadow-md text-sm"
            >
              <Save className="w-4 h-4" /> Simpan
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Hover Outline & Pencil for Admin Mode */}
          {isAdminMode && (
            <>
              <div className="absolute -inset-2 md:-inset-4 bg-primary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center border border-primary/20 border-dashed z-0 pointer-events-none" />
              <button 
                onClick={handleEditClick}
                className="absolute top-0 right-0 sm:top-[-4px] sm:right-[-4px] z-10 p-2 sm:p-2.5 bg-primary text-primary-foreground rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all hover:scale-110 active:scale-95 cursor-pointer"
                title="Edit Teks Utama"
              >
                <Pencil className="w-4 h-4" />
              </button>
            </>
          )}
          
          {/* Actual Text */}
          <div className="relative z-10 pointer-events-none">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">{title}</h1>
            <p className="text-muted-foreground mt-1 md:text-lg md:mt-3 max-w-xl md:mx-auto">{subtitle}</p>
          </div>
        </>
      )}
    </motion.div>
  );
}
