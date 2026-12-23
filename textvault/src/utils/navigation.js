// src/utils/navigation.js

/**
 * Fungsi navigasi manual untuk memicu re-render pada App.jsx
 * tanpa perlu reload halaman penuh.
 */
export const navigate = (path) => {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  window.location.hash = `#${normalized}`;
};