# Aturan Pengembangan Web Demo (Tanpa Backend)

## Do's (Library Wajib)
Gunakan pustaka berikut untuk pengembangan UI dan logika:
- **Framework Dasar:** React + TypeScript (via Vite).
- **Styling & UI:** Tailwind CSS, `shadcn/ui`, `clsx`, `tailwind-merge`.
- **Ikon:** Lucide React (`lucide-react`).
- **Animasi & Transisi:** Framer Motion.
- **State Management:** Zustand (gunakan middleware `persist` jika butuh simpan di LocalStorage).
- **Data Mocking:** `@faker-js/faker` (wajib untuk data dummy realistis) dan MSW (Mock Service Worker untuk simulasi API).
- **Form Handling:** React Hook Form (`react-hook-form`) divalidasi dengan Zod (`zod`, `@hookform/resolvers`).
- **Feedback / Toast:** Sonner (`sonner`).

## Don'ts (Larangan)
- Dilarang membuat backend (Express/Node dll); semua simulasi data harus menggunakan Zustand atau MSW.
- Dilarang mencampur framework CSS lain; patuhi Tailwind CSS dan token dari shadcn.
- Dilarang menggunakan data dummy *hardcoded* teks statis asal-asalan (seperti "test", "lorem ipsum", "foo"); selalu panggil Faker.js.
- Dilarang membuat file satu komponen terlalu masif/panjang; pecah menjadi komponen UI kecil-kecil (Atomic Design).
