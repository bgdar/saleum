import { pageRoutes } from 'virtual:file-routes';
import { createRouter, intentPreload } from '@solidjs/router';
import { fileRoutes } from '@solidjs/router/fs';

export const Router = createRouter({
  // Mengambil daftar semua halaman yang otomatis dipindai oleh plugin Vite (filesystem-routing) dari folder src/routes tanpa perlu didaftarkan manual satu per satu.
  routes: fileRoutes(pageRoutes),

// Fitur opsional untuk mempercepat perpindahan halaman. Saat kursor diarahkan (hover) atau fokus menyentuh sebuah link, Solid akan diam-diam mengunduh kode halaman dan data preload-nya sebelum link benar-benar diklik.

  preloadLinks: intentPreload(),
});

export const { paths } = Router;
