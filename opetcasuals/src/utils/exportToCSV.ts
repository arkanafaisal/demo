import type { Product } from '../store/productStore';

export function exportProductsToCSV(products: Product[]) {
  // Sort products by createdAt descending (newest first)
  const sortedProducts = [...products].sort((a, b) => {
    const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
    return timeB - timeA;
  });

  // CSV Headers
  const headers = [
    'Nama Produk',
    'Ukuran',
    'Status',
    'Tanggal Ditambahkan',
    'Kelebihan (Plus)',
    'Kekurangan (Minus)',
    'Shopee Link',
    'Gambar'
  ];

  // Map data to CSV rows
  const rows = sortedProducts.map(product => {
    const dateStr = product.createdAt 
      ? new Date(product.createdAt).toLocaleDateString('id-ID', { dateStyle: 'long' }) 
      : '';
    
    // Create Excel-friendly HYPERLINK formulas for images
    const imagesStr = product.images && product.images.length > 0 
      ? product.images.map((img, i) => `=HYPERLINK("${img}", "Gambar ${i + 1}")`).join(' | ')
      : '';

    return [
      escapeCSV(product.name),
      escapeCSV(product.size || ''),
      product.isSoldOut ? 'Terjual' : 'Tersedia',
      escapeCSV(dateStr),
      escapeCSV(product.plus ? product.plus.join(', ') : ''),
      escapeCSV(product.minus ? product.minus.join(', ') : ''),
      escapeCSV(product.shopeeLink || ''),
      escapeCSV(imagesStr)
    ].join(',');
  });

  // Combine headers and rows
  const csvContent = [headers.join(','), ...rows].join('\n');

  // Trigger download
  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' }); // \uFEFF is BOM for Excel UTF-8 support
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', `Database_Produk_OpetCasuals_${new Date().toISOString().slice(0, 10)}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Helper to escape fields containing commas, quotes, or newlines
function escapeCSV(field: string): string {
  if (!field) return '';
  const stringField = String(field);
  if (stringField.includes(',') || stringField.includes('"') || stringField.includes('\n') || stringField.startsWith('=')) {
    // Escape quotes by doubling them
    return `"${stringField.replace(/"/g, '""')}"`;
  }
  return stringField;
}
