export type FieldType = 'string' | 'text' | 'boolean' | 'select' | 'image' | 'array_string' | 'array_image';

export interface FieldSchema {
  id: string;
  type: FieldType;
  label: string;
  placeholder?: string;
  required?: boolean;
  options?: { label: string; value: string }[];
  hint?: string;
}

export interface SectionSchema {
  id: string;
  label: string;
  type: 'object' | 'array';
  itemTitleField?: string;
  fields: FieldSchema[];
}

export const CMS_SCHEMA: SectionSchema[] = [
  {
    id: 'storeSettings',
    label: 'Pengaturan Toko',
    type: 'object',
    fields: [
      { id: 'defaultWhatsApp', type: 'string', label: 'Nomor WhatsApp Utama', placeholder: '6281234567890', hint: 'Gunakan awalan 62 tanpa spasi atau +.' },
      { id: 'heroJargon_id', type: 'text', label: 'Jargon / Hook Halaman Depan (ID)', placeholder: 'Ready Stock, Sepatu Hype Original, Harga Pelajar, Sikat Sebelum Diambil Orang' },
      { id: 'heroJargon_en', type: 'text', label: 'Jargon / Hook Halaman Depan (EN)', placeholder: 'Ready Stock, Original Hype Sneakers, Student Prices, Grab Em Before They Are Gone' },
      { id: 'purchaseExplanation_id', type: 'text', label: 'Penjelasan Metode Pembelian (ID)', placeholder: 'Beli via Shopee atau hubungi admin via WhatsApp untuk pertanyaan, transfer bank, atau COD' },
      { id: 'purchaseExplanation_en', type: 'text', label: 'Penjelasan Metode Pembelian (EN)', placeholder: 'Buy via Shopee or contact admin via WhatsApp for inquiries, bank transfer, or COD' },
      { id: 'waPretext_id', type: 'text', label: 'Pre-text Template Pesan WhatsApp (ID)', placeholder: 'Halo admin OpetCasuals, saya tertarik untuk membeli produk...' },
      { id: 'waPretext_en', type: 'text', label: 'Pre-text Template Pesan WhatsApp (EN)', placeholder: 'Hello OpetCasuals admin, I am interested in buying...' }
    ]
  },
  {
    id: 'products',
    label: 'Daftar Produk',
    type: 'array',
    itemTitleField: 'name',
    fields: [
      { id: 'name', type: 'string', label: 'Nama Produk', required: true, placeholder: 'Nike Air Force 1' },
      { id: 'size', type: 'string', label: 'Ukuran (Size)', placeholder: '42', hint: 'Kosongkan jika produk tidak memiliki ukuran (misal: shawl).' },
      { 
        id: 'isSoldOut', 
        type: 'select', 
        label: 'Status Penjualan', 
        options: [
          { label: 'Tersedia', value: 'false' }, 
          { label: 'Terjual (Sold Out)', value: 'true' }
        ] 
      },
      { id: 'shopeeLink', type: 'string', label: 'Link Shopee (Opsional)', placeholder: 'https://shopee.co.id/...' },
      { id: 'whatsapp', type: 'string', label: 'Nomor WhatsApp Khusus (Opsional)', hint: 'Kosongkan jika ingin menggunakan Nomor WhatsApp Utama toko', placeholder: '6281234...' },
      { id: 'plus', type: 'array_string', label: 'Kelebihan (Plus / Kondisi Baik)' },
      { id: 'minus', type: 'array_string', label: 'Kekurangan (Minus / Defect)' },
      { id: 'images', type: 'array_image', label: 'Gambar Produk' }
    ]
  }
];

// Helper to generate empty defaults based on schema
export const generateEmptyDataForSchema = (section: SectionSchema) => {
  if (section.type === 'array') {
    return [];
  }
  
  const obj: any = {};
  section.fields.forEach(field => {
    switch(field.type) {
      case 'array_string':
      case 'array_image':
        obj[field.id] = [];
        break;
      case 'boolean':
        obj[field.id] = false;
        break;
      case 'select':
        obj[field.id] = field.options?.[0]?.value || '';
        break;
      default:
        obj[field.id] = '';
    }
  });
  return obj;
};

// Helper for generating an empty array item
export const generateEmptyItemForArray = (section: SectionSchema) => {
  const obj: any = { id: '' }; // UUID usually goes here, backend typically sets it, but we can have it empty
  section.fields.forEach(field => {
    switch(field.type) {
      case 'array_string':
      case 'array_image':
        obj[field.id] = [];
        break;
      case 'boolean':
        obj[field.id] = false;
        break;
      case 'select':
        obj[field.id] = field.options?.[0]?.value || '';
        break;
      default:
        obj[field.id] = '';
    }
  });
  return obj;
};
