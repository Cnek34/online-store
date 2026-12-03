import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'url'
import path, { dirname } from 'path';
import tailwindcss from '@tailwindcss/vite'
import svgr from 'vite-plugin-svgr'

const __filePath = fileURLToPath(import.meta.url);
const __dirname = dirname(__filePath);

export default defineConfig({
  base: '/online-store/',
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
    tailwindcss(),
    svgr(),
  ],
  resolve:  {
    alias: {
      "@components": path.resolve(__dirname, "./src/components"),
      "@ui": path.resolve(__dirname, "./src/components/ui"),
      "@icons": path.resolve(__dirname, "./src/icons"),
      "@pages": path.resolve(__dirname, "./src/pages"),
      "@utils-types": path.resolve(__dirname, "./src/utils/types"),
    }
  }
})
