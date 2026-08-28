/**
 * Mengubah link Google Drive biasa (viewer/share link) menjadi link direct CDN (uc?export=view).
 * Jika link yang diberikan bukan link Google Drive, fungsi akan mengembalikan link aslinya tanpa perubahan.
 */
export function getDirectDriveLink(url: string | undefined): string {
  if (!url) return '';

  try {
    const urlObj = new URL(url);

    // Pastikan ini adalah domain Google Drive
    if (urlObj.hostname === 'drive.google.com') {
      let fileId = '';

      // Format 1: https://drive.google.com/file/d/{FILE_ID}/view
      const pathSegments = urlObj.pathname.split('/');
      const dIndex = pathSegments.indexOf('d');
      if (dIndex !== -1 && pathSegments.length > dIndex + 1) {
        fileId = pathSegments[dIndex + 1] || '';
      }
      
      // Format 2: https://drive.google.com/open?id={FILE_ID}
      if (!fileId && urlObj.searchParams.has('id')) {
        fileId = urlObj.searchParams.get('id') || '';
      }

      // Jika berhasil mengekstrak ID, buat direct link menggunakan endpoint thumbnail yang lebih andal untuk gambar
      if (fileId) {
        return `https://drive.google.com/thumbnail?id=${fileId}&sz=w1000`;
      }
    }
  } catch (e) {
    // Jika URL tidak valid, kembalikan apa adanya (mungkin relative path seperti /cv.pdf)
    return url;
  }

  return url;
}
