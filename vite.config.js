import autoprefixer from 'autoprefixer';
import path from 'path';
import { defineConfig } from 'vite';
import viteCompression from 'vite-plugin-compression';
import removeConsole from 'vite-plugin-remove-console';
import svgLoader from 'vite-svg-loader';

export default ({ mode }) => {
    return defineConfig({
        plugins: [
            viteCompression({
                algorithm: 'brotliCompress'
            }),
            removeConsole(),
            svgLoader()
        ],
        server: {
            host: 'localhost',
            port: 3000
        },
        css: {
            postcss: {
                plugins: [
                    autoprefixer()
                ]
            }
        }
    });
}
