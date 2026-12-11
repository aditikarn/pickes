import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration for deploying PICKES at https://emperorsmartsolutions.com/pickes/
export default defineConfig({
  base: '/pickes/',
  plugins: [react()],
  server: {
    watch: {
      ignored: ['**/*.zip', '**/*.pdf'],
    },
  },
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'three',
      '@react-three/fiber',
      '@react-three/drei/core/Environment',
      '@react-three/drei/core/Lightformer',
      '@react-three/drei/core/ContactShadows',
      '@react-three/drei/core/Float',
      '@react-three/drei/core/OrbitControls',
    ],
  },
  build: {
    chunkSizeWarningLimit: 1500,
  },
});
