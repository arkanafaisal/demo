import { Save, ShoppingBag, MessageCircle } from 'lucide-react';
import { useCmsStore } from '../store/cmsStore';
import { useState, useEffect } from 'react';
import { ResponsiveModal } from './ResponsiveModal';

const DEFAULT_SEED = {
  whatsapp: '6289510504341',
  instagramUrl: 'https://instagram.com',
  shopeeUrl: 'https://shopee.co.id',
  idSlogan: 'Sepatu hype original harga pelajar, sikat sebelum diambil orang!',
  enSlogan: "Original hype sneakers at student prices, grab them before they're gone!",
  idPaymentInfo: 'Kami melayani pembayaran melalui transfer bank langsung, pemesanan aman via Shopee, atau Cash On Delivery (COD) khusus untuk area Surakarta/Solo. Silakan hubungi admin untuk detail lebih lanjut.',
  enPaymentInfo: 'We accept direct bank transfers, secure orders via Shopee, or Cash On Delivery (COD) specifically for the Surakarta/Solo area. Please contact our admin for more details.',
};

interface StoreSettingsEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (newSettings: any) => void;
}

export function StoreSettingsEditModal({ isOpen, onClose, onSave }: StoreSettingsEditModalProps) {
  const globalContent = useCmsStore((state) => state.content);

  const [idSlogan, setIdSlogan] = useState('');
  const [enSlogan, setEnSlogan] = useState('');
  const [idPaymentInfo, setIdPaymentInfo] = useState('');
  const [enPaymentInfo, setEnPaymentInfo] = useState('');

  const [instagramUrl, setInstagramUrl] = useState('');
  const [shopeeUrl, setShopeeUrl] = useState('');
  const [whatsapp, setWhatsapp] = useState('');

  // Sync state when opened
  useEffect(() => {
    if (isOpen) {
      setIdSlogan(globalContent.id?.heroSubtitle || DEFAULT_SEED.idSlogan);
      setEnSlogan(globalContent.en?.heroSubtitle || DEFAULT_SEED.enSlogan);
      setIdPaymentInfo(globalContent.id?.paymentInfo || DEFAULT_SEED.idPaymentInfo);
      setEnPaymentInfo(globalContent.en?.paymentInfo || DEFAULT_SEED.enPaymentInfo);

      setInstagramUrl(globalContent.instagramUrl || DEFAULT_SEED.instagramUrl);
      setShopeeUrl(globalContent.shopeeUrl || DEFAULT_SEED.shopeeUrl);
      setWhatsapp(globalContent.whatsapp || DEFAULT_SEED.whatsapp);
    }
  }, [isOpen, globalContent]);

  const handleSave = () => {
    const updatedContent = {
      ...globalContent,
      instagramUrl: instagramUrl.trim() || DEFAULT_SEED.instagramUrl,
      shopeeUrl: shopeeUrl.trim() || DEFAULT_SEED.shopeeUrl,
      whatsapp: whatsapp.trim() || DEFAULT_SEED.whatsapp,
      id: {
        ...globalContent.id,
        heroSubtitle: idSlogan.trim() || DEFAULT_SEED.idSlogan,
        paymentInfo: idPaymentInfo.trim() || DEFAULT_SEED.idPaymentInfo,
      },
      en: {
        ...globalContent.en,
        heroSubtitle: enSlogan.trim() || DEFAULT_SEED.enSlogan,
        paymentInfo: enPaymentInfo.trim() || DEFAULT_SEED.enPaymentInfo,
      }
    };
    onSave(updatedContent);
    onClose();
  };

  return (
    <ResponsiveModal
      isOpen={isOpen}
      onClose={onClose}
      className="max-w-2xl h-[90vh] sm:max-h-[90vh]"
    >


      {/* Form Content */}
      <div className="p-4 sm:p-6 overflow-y-auto flex flex-col gap-6 custom-scrollbar flex-1">

        {/* Slogan */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-foreground">Slogan Utama (ID)</label>
            <textarea
              value={idSlogan}
              onChange={(e) => setIdSlogan(e.target.value)}
              className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary resize-none h-24"
              placeholder="Contoh: Sepatu hype harga pelajar..."
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-foreground">Main Slogan (EN)</label>
            <textarea
              value={enSlogan}
              onChange={(e) => setEnSlogan(e.target.value)}
              className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary resize-none h-24"
              placeholder="e.g: Original hype sneakers..."
            />
          </div>
        </div>

        {/* Payment Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-foreground">Penjelasan Pembayaran (ID)</label>
            <textarea
              value={idPaymentInfo}
              onChange={(e) => setIdPaymentInfo(e.target.value)}
              className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary resize-none h-32"
              placeholder="Contoh: Kami melayani pembayaran..."
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-foreground">Payment Information (EN)</label>
            <textarea
              value={enPaymentInfo}
              onChange={(e) => setEnPaymentInfo(e.target.value)}
              className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary resize-none h-32"
              placeholder="e.g: We accept direct bank transfers..."
            />
          </div>
        </div>

        {/* Social Links */}
        <div className="space-y-4">
          {/* Instagram */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888] text-white flex items-center justify-center shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </div>
            <div className="flex-1">
              <input
                type="text"
                value={instagramUrl}
                onChange={(e) => setInstagramUrl(e.target.value)}
                className="w-full bg-muted/50 border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary"
                placeholder="https://instagram.com/username"
              />
            </div>
          </div>

          {/* Shopee */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#ee4d2d] text-white flex items-center justify-center shrink-0">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <input
                type="text"
                value={shopeeUrl}
                onChange={(e) => setShopeeUrl(e.target.value)}
                className="w-full bg-muted/50 border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary"
                placeholder="https://shopee.co.id/username"
              />
            </div>
          </div>

          {/* WhatsApp */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <input
                type="text"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                className="w-full bg-muted/50 border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary"
                placeholder="628xxxxxxxxxx (Format Internasional tanpa +)"
              />
            </div>
          </div>
        </div>

      </div>

      {/* Footer */}
      <div className="p-4 sm:p-6 border-t border-border bg-muted/30 flex justify-end gap-3 shrink-0">
        <button
          onClick={onClose}
          className="px-6 py-2.5 rounded-xl font-bold border border-border hover:bg-muted text-foreground transition-colors cursor-pointer"
        >
          Batal
        </button>
        <button
          onClick={handleSave}
          className="px-6 py-2.5 rounded-xl font-bold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 flex items-center gap-2 cursor-pointer"
        >
          <Save className="w-4 h-4" />
          Simpan
        </button>
      </div>

    </ResponsiveModal>
  );
}
