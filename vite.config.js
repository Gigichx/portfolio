import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

export default defineConfig({
    // percorsi relativi: funziona sia in locale sia su GitHub Pages sotto /portfolio/
    base: './',
    plugins: [react()],
    server: {
        host: '0.0.0.0',
        port: 3000,
        strictPort: true
    },
    build: {
        rollupOptions: {
            input: {
                main: fileURLToPath(new URL('index.html', import.meta.url)),
                success: fileURLToPath(new URL('success.html', import.meta.url))
            }
        }
    }
});