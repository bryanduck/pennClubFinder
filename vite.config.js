import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // The bundled Penn Clubs dataset (531 clubs) pushes the main chunk to
    // ~600 kB (~145 kB gzipped), which is fine for this demo.
    chunkSizeWarningLimit: 800,
  },
})
