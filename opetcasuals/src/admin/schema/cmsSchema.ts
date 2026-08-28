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
    id: 'products',
    label: 'Produk (Sepatu)',
    type: 'array',
    itemTitleField: 'name',
    fields: [
      { id: 'name', type: 'string', label: 'Nama Sepatu', required: true, placeholder: 'Nike Air Force 1' },
      { id: 'size', type: 'string', label: 'Ukuran (Size)', placeholder: '42' },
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
      { id: 'whatsapp', type: 'string', label: 'Nomor WhatsApp (Opsional)', hint: 'Kosongkan jika menggunakan nomor WA toko bawaan', placeholder: '6281234...' },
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
