import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/weather-dashboard-v2-ts/',
  plugins: [tailwindcss()],
});
