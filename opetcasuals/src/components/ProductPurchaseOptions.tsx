import { MessageCircle, ShoppingBag } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { siteConfig } from '../i18n/config';
import type { Product } from '../store/productStore';
import { useCmsStore } from '../store/cmsStore';

interface ProductPurchaseOptionsProps {
  product: Product;
  onClose: () => void;
}

export function ProductPurchaseOptions({ product, onClose }: ProductPurchaseOptionsProps) {
  const { t, i18n } = useTranslation();
  const currentLang = (i18n.language === 'id' || i18n.language === 'en') ? i18n.language : 'id';
  const heroContent = useCmsStore((state) => state.content[currentLang]);

  let waMessage = heroContent.waMessageText || "Halo {{brandName}}, saya mau tanya tentang {{productName}} {{productSize}}. Apakah masih ada?";
  waMessage = waMessage
    .replace('{{brandName}}', siteConfig.brand.name)
    .replace('{{productName}}', product.name)
    .replace('{{productSize}}', product.size ? `(${t('productCard.sizePrefix')} ${product.size}) ` : '');

  const waHref = `https://wa.me/${product.whatsapp || useCmsStore.getState().content.whatsapp}?text=${encodeURIComponent(waMessage)}`;

  if (product.isSoldOut) {
    return (
      <div className="flex flex-col gap-3 shrink-0 w-full">
        <div className="flex items-center justify-center p-4 bg-muted/50 rounded-2xl border border-border">
          <p className="text-center font-bold text-muted-foreground text-sm sm:text-base">
            {t('productCard.itemSoldOut', 'Maaf, sepatu ini sudah terjual.')}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 shrink-0 w-full">
      <p className="text-center md:text-left text-sm font-semibold text-muted-foreground mb-1 md:mb-2">
        {heroContent.purchaseOptionsText}
      </p>
      <a 
        href={waHref}
        target="_blank"
        rel="noreferrer"
        onClick={onClose}
        className="flex items-center justify-center gap-2 w-full bg-[#25D366] text-white hover:bg-[#20bd5a] py-3 rounded-2xl font-bold text-sm sm:text-base transition-transform active:scale-95 shadow-md shadow-[#25D366]/20 cursor-pointer"
        title="Hubungi penjual via WhatsApp"
      >
        <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
        {t('modal.waButton')}
      </a>
      {product.shopeeLink && (
        <a 
          href={product.shopeeLink}
          target="_blank"
          rel="noreferrer"
          onClick={onClose}
          className="flex items-center justify-center gap-2 w-full bg-[#EE4D2D] text-white hover:bg-[#d74325] py-3 rounded-2xl font-bold text-sm sm:text-base transition-transform active:scale-95 shadow-md shadow-[#EE4D2D]/20 cursor-pointer"
          title="Beli produk ini di Shopee"
        >
          <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
          {t('modal.shopeeButton')}
        </a>
      )}
    </div>
  );
}
