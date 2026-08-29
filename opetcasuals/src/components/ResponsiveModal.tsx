import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '../lib/utils';
import { useScrollLock } from '../hooks/useScrollLock';
import React, { useEffect, useState } from 'react';

interface ResponsiveModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  className?: string; // For sizing like max-w-md, max-h-[80vh]
}

export function ResponsiveModal({ isOpen, onClose, children, className }: ResponsiveModalProps) {
  useScrollLock(isOpen);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4 pointer-events-auto">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm" 
            onClick={onClose}
          />
          <motion.div 
            initial={{ 
              y: isMobile ? "100%" : 0, 
              opacity: isMobile ? 1 : 0, 
              scale: isMobile ? 1 : 0.95 
            }}
            animate={{ 
              y: 0, 
              opacity: 1, 
              scale: 1 
            }}
            exit={{ 
              y: isMobile ? "100%" : 0, 
              opacity: isMobile ? 1 : 0, 
              scale: isMobile ? 1 : 0.95 
            }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            drag={isMobile ? "y" : false}
            dragDirectionLock
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 1 }}
            onDragEnd={(_e, info) => {
              if (info.offset.y > 100 || info.velocity.y > 400) {
                onClose();
              }
            }}
            className={cn(
              "relative z-50 w-full bg-background rounded-t-[2.5rem] sm:rounded-[2rem] shadow-2xl border-t-2 sm:border border-foreground/10 dark:border-white/30 sm:dark:border-border overflow-hidden flex flex-col",
              className
            )}
          >
            {/* Drag Handle (Mobile only) */}
            <div className="w-full flex justify-center pt-4 pb-2 shrink-0 bg-background sticky top-0 z-20 pointer-events-none sm:hidden">
              <div className="w-12 h-1.5 bg-foreground/20 dark:bg-white/40 rounded-full pointer-events-auto" />
            </div>

            {/* Close Button (Desktop only) */}
            <button 
              onClick={onClose}
              className="hidden sm:block absolute right-4 top-4 sm:right-6 sm:top-6 z-30 p-2 bg-muted rounded-full hover:bg-muted/80 transition-colors cursor-pointer"
              title="Tutup"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto w-full flex flex-col min-h-0 [&::-webkit-scrollbar]:hidden z-10 relative">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
