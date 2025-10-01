import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';




export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      'axios': path.resolve(__dirname, './node_modules/axios/dist/axios.min.js')
    }
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        secure: false
      }
    },
    host: 'localhost',
    port: 5173,
    strictPort: true,
  },
  build: {
    sourcemap: false // Désactive les source maps en production
  },
  optimizeDeps: {
    include: ['react-bootstrap'],
  },
   
});




// import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react';
// import path from 'path';

// export default defineConfig({
//   plugins: [react()],
//   resolve: {
//     alias: {
//       '@': path.resolve(__dirname, './src'),
//       'axios': path.resolve(__dirname, './node_modules/axios/dist/axios.min.js')
//     },
//     extensions: ['.js', '.jsx', '.json']
//   },
//   server: {
//     cors: true,
//     strictPort: true,
//     port: 5173,
//     hmr: {
//       protocol: 'ws',
//       host: 'localhost'
//     }
//   },
//   build: {
//     sourcemap: 'hidden',
//     minify: 'esbuild',
//     rollupOptions: {
//       external: ['axios']
//     }
//   }
// });












// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'
// import path from 'path';

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
//   server: {
//     proxy: {
//       '/api': 'http://localhost:8000',
//       '/sanctum': 'http://localhost:8000'
//     },
//     cors: true,
//     strictPort: true,
//     port: 5173
//   },
 
//   resolve: {
//     alias: {
//       '@': path.resolve(__dirname, './src'),
//     }
//   },
// })
// import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react';

// export default defineConfig({
//   plugins: [react()],
//   server: {
//     port: 5173,
//     strictPort: true,
//     // Ajoutez ces options pour les source maps
//     sourcemap: {
//       hidden: false,
//       inline: false,
//     }
//   },
//   build: {
//     sourcemap: true,
//   },
//   resolve: {
//     alias: {
//       '@': '/src'
//     }
//   }
// });

