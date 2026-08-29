import { useState, useEffect, useRef } from 'react';
import { Save, ImagePlus, Trash2, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { Product } from '../../store/productStore';
import { TagInput } from '../../components/TagInput';
import { ResponsiveModal } from '../../components/ResponsiveModal';
import { api } from '../../utils/api';
import { toast } from 'sonner';

interface ProductEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: Product | null;
  mode?: 'add' | 'edit';
  onSave: (updatedProduct: Product) => void;
  onDelete?: (id: string) => void;
}

export function ProductEditModal({ isOpen, onClose, product, mode = 'edit', onSave, onDelete }: ProductEditModalProps) {
  const { t } = useTranslation();

  const [name, setName] = useState('');
  const [size, setSize] = useState('');
  const [plus, setPlus] = useState<string[]>([]);
  const [minus, setMinus] = useState<string[]>([]);
  const [isSoldOut, setIsSoldOut] = useState(false);
  const [shopeeLink, setShopeeLink] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (mode === 'edit' && product) {
      setName(product.name || '');
      setSize(product.size || '');
      setPlus(product.plus || []);
      setMinus(product.minus || []);
      setIsSoldOut(product.isSoldOut || false);
      setShopeeLink(product.shopeeLink || '');
      setWhatsapp(product.whatsapp || '');
      setImages(product.images || []);
    } else if (mode === 'add' && isOpen) {
      const savedDraft = localStorage.getItem('opetcasuals_add_draft');
      if (savedDraft) {
        try {
          const parsed = JSON.parse(savedDraft);
          setName(parsed.name || '');
          setSize(parsed.size || '');
          setPlus(parsed.plus || []);
          setMinus(parsed.minus || []);
          setIsSoldOut(parsed.isSoldOut || false);
          setShopeeLink(parsed.shopeeLink || '');
          setWhatsapp(parsed.whatsapp || '');
          setImages(parsed.images || []);
          return;
        } catch (e) {
          // ignore parse error
        }
      }
      // Fallback to empty if no draft or error
      setName('');
      setSize('');
      setPlus([]);
      setMinus([]);
      setIsSoldOut(false);
      setShopeeLink('');
      setWhatsapp('');
      setImages([]);
    }
  }, [product, mode, isOpen]);

  // Save draft continuously when adding
  useEffect(() => {
    if (mode === 'add' && isOpen) {
      const draft = { name, size, plus, minus, isSoldOut, shopeeLink, whatsapp, images };
      localStorage.setItem('opetcasuals_add_draft', JSON.stringify(draft));
    }
  }, [name, size, plus, minus, isSoldOut, shopeeLink, whatsapp, images, mode, isOpen]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      toast.error(t('api.error.uploadTooLarge'));
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    const formData = new FormData();
    formData.append('image', file);

    setIsUploading(true);
    try {
      const res = await api('upload', {
        method: 'POST',
        data: formData
      });

      if (res.success && res.data?.url) {
        setImages(prev => [...prev, res.data.url]);
        toast.success(t('api.success.upload'));
      } else {
        toast.error(t(res.message));
      }
    } catch (err: any) {
      toast.error(t('api.error.network'));
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const removeImage = (indexToRemove: number) => {
    setImages(prev => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleSave = () => {
    if (mode === 'edit' && !product) return;

    if (mode === 'add') {
      onSave({
        id: `prod-${Date.now()}`,
        name,
        size,
        plus: plus.length > 0 ? plus : undefined,
        minus: minus.length > 0 ? minus : undefined,
        isSoldOut,
        shopeeLink: shopeeLink.trim() ? shopeeLink.trim() : undefined,
        whatsapp: whatsapp.trim() ? whatsapp.trim() : undefined,
        images,
        isWishlisted: false,
        isBroken: false
      });
      localStorage.removeItem('opetcasuals_add_draft');
    } else if (product) {
      onSave({
        ...product,
        name,
        size,
        plus: plus.length > 0 ? plus : undefined,
        minus: minus.length > 0 ? minus : undefined,
        isSoldOut,
        shopeeLink: shopeeLink.trim() ? shopeeLink.trim() : undefined,
        whatsapp: whatsapp.trim() ? whatsapp.trim() : undefined,
        images,
      });
    }
    onClose();
  };

  return (
    <ResponsiveModal isOpen={isOpen} onClose={onClose} className="sm:max-w-lg max-h-[90vh]">
      {/* Header */}
      <div className="flex items-center justify-between p-4 sm:p-6 border-b border-border/50 bg-background sticky top-0 z-30">
        <div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight">
            {mode === 'add' ? t('admin.productEdit.addTitle') : t('admin.productEdit.editTitle')}
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            {mode === 'add' ? t('admin.productEdit.addSubtitle') : t('admin.productEdit.editSubtitle')}
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 sm:p-6 flex flex-col gap-5">
        {/* Images Horizontal Carousel */}
        <div className="space-y-2">
          <label className="text-sm font-semibold ml-1">Foto Produk</label>
          <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-2 pt-1 items-center">
            {images.map((img, idx) => (
              <div key={idx} className="group relative snap-center w-28 h-28 shrink-0 rounded-xl overflow-hidden border border-border shadow-sm">
                <img src={img} alt={`Preview ${idx + 1}`} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    className="p-2 bg-destructive text-destructive-foreground rounded-full hover:scale-110 active:scale-95 transition-transform"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
            
            <div 
              onClick={() => !isUploading && fileInputRef.current?.click()}
              className={`snap-center w-28 h-28 shrink-0 rounded-xl border-2 border-dashed border-border flex flex-col items-center justify-center cursor-pointer transition-colors ${isUploading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-muted/50 hover:border-primary/50'}`}
            >
              {isUploading ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin text-muted-foreground mb-2" />
                  <span className="text-xs font-medium text-muted-foreground">{t('admin.productEdit.uploading')}</span>
                </>
              ) : (
                <>
                  <ImagePlus className="w-6 h-6 text-muted-foreground mb-2" />
                  <span className="text-xs font-medium text-muted-foreground">{t('admin.productEdit.addImage')}</span>
                </>
              )}
            </div>
          </div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleUpload}
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold ml-1">{t('admin.productEdit.nameLabel')}</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('admin.productEdit.namePlaceholder')}
            className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/50 outline-none transition-all"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold ml-1">{t('admin.productEdit.sizeLabel')}</label>
          <input
            type="text"
            value={size}
            onChange={(e) => setSize(e.target.value)}
            placeholder={t('admin.productEdit.sizePlaceholder')}
            className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/50 outline-none transition-all"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold ml-1">{t('admin.productEdit.statusLabel')}</label>
          <div className="flex bg-background border border-border rounded-xl p-1 relative z-0">
            <div
              className="absolute inset-y-1 w-[calc(50%-0.25rem)] bg-primary/10 rounded-lg transition-transform duration-300 ease-in-out -z-10"
              style={{ transform: isSoldOut ? 'translateX(100%)' : 'translateX(0)' }}
            />
            <button
              type="button"
              onClick={() => setIsSoldOut(false)}
              className={`flex-1 py-2 text-sm font-bold transition-colors ${!isSoldOut ? 'text-primary' : 'text-muted-foreground'}`}
            >
              {t('admin.productEdit.statusAvailable')}
            </button>
            <button
              type="button"
              onClick={() => setIsSoldOut(true)}
              className={`flex-1 py-2 text-sm font-bold transition-colors ${isSoldOut ? 'text-primary' : 'text-muted-foreground'}`}
            >
              {t('admin.productEdit.statusSoldOut')}
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold ml-1">{t('admin.productEdit.shopeeLabel')}</label>
          <input
            type="url"
            value={shopeeLink}
            onChange={(e) => setShopeeLink(e.target.value)}
            placeholder={t('admin.productEdit.shopeePlaceholder')}
            className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/50 outline-none transition-all"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold ml-1">{t('admin.productEdit.waLabel')}</label>
          <p className="text-xs text-muted-foreground ml-1 mb-2">{t('admin.productEdit.waHelp')}</p>
          <input
            type="text"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder={t('admin.productEdit.waPlaceholder')}
            className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/50 outline-none transition-all"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold ml-1 text-primary">{t('admin.productEdit.plusLabel')}</label>
          <p className="text-xs text-muted-foreground ml-1 mb-2">{t('admin.productEdit.tagHelp')}</p>
          <TagInput
            value={plus}
            onChange={setPlus}
            placeholder={t('admin.productEdit.tagPlaceholder')}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold ml-1 text-destructive">{t('admin.productEdit.minusLabel')}</label>
          <p className="text-xs text-muted-foreground ml-1 mb-2">{t('admin.productEdit.tagHelp')}</p>
          <TagInput
            value={minus}
            onChange={setMinus}
            variant="destructive"
            placeholder={t('admin.productEdit.tagPlaceholder')}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 sm:p-6 border-t border-border/50 bg-background flex flex-col gap-3">
        <button
          onClick={handleSave}
          disabled={mode === 'add' && !name.trim()}
          className="cursor-pointer w-full py-3 sm:py-4 px-4 bg-primary text-primary-foreground font-bold rounded-xl shadow-lg hover:shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Save className="w-5 h-5" />
          {mode === 'add' ? t('admin.productEdit.addButton') : t('admin.productEdit.saveButton')}
        </button>
        
        {mode === 'edit' && product && onDelete && (
          <button
            onClick={() => {
              if (window.confirm(t('admin.productEdit.deleteConfirm'))) {
                onDelete(product.id);
                onClose();
              }
            }}
            className="cursor-pointer w-full py-3 sm:py-4 px-4 bg-destructive/10 text-destructive font-bold rounded-xl hover:bg-destructive/20 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            {t('admin.productEdit.deleteButton')}
          </button>
        )}
      </div>
    </ResponsiveModal>
  );
}
