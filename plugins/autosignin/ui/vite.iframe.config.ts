import path from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig({
  root: __dirname,
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  esbuild: { jsx: 'automatic', jsxImportSource: 'react' },
  build: {
    outDir: path.resolve(__dirname, 'iframe'),
    emptyOutDir: true,
    sourcemap: false,
    minify: 'esbuild',
    lib: { entry: path.resolve(__dirname, 'src/iframe.tsx'), formats: ['es'], fileName: () => 'index.mjs' },
  },
})
