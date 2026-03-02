import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Railway injects $PORT at runtime.
// Vite preview picks it up via the --port flag in package.json scripts.
export default defineConfig({
  plugins: [react()],

  server: {
    host:       '0.0.0.0',
    port:       parseInt(process.env.PORT || '3000', 10),
    strictPort: false,
  },

  preview: {
    host:        '0.0.0.0',
    port:        parseInt(process.env.PORT || '3000', 10),
    strictPort:  false,
    allowedHosts: ['all'],
  },

  build: {
    outDir:    'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
        },
      },
    },
  },
});
