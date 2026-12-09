import { AlertTriangle } from 'lucide-react';
import { ResponsiveModal } from './ResponsiveModal';

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
}

export function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel,
  cancelLabel,
}: ConfirmModalProps) {
  return (
    <ResponsiveModal isOpen={isOpen} onClose={onClose} className="sm:max-w-sm">
      <div className="p-5 sm:p-6 flex flex-col gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-destructive/10 text-destructive flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold tracking-tight">{title}</h3>
            <p className="text-sm text-muted-foreground">{message}</p>
          </div>
        </div>

        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer px-4 py-2.5 rounded-xl font-semibold border border-border hover:bg-muted text-foreground transition-colors"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="cursor-pointer px-4 py-2.5 rounded-xl font-bold bg-destructive text-destructive-foreground hover:bg-destructive/90 active:scale-95 transition-all"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </ResponsiveModal>
  );
}

