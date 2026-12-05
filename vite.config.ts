import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const dropProductionDebug = () => ({ name: 'drop-production-debug', apply: 'build' as const, transform(code: string, id: string) { if (!id.includes('/src/')) return null; return { code: code.replace(/console\.(?:log|warn|error|info|debug|table)\s*\([^\n]*?\);?/g, '').replace(/\bdebugger;?/g, ''), map: null } } })

export default defineConfig({
  plugins: [react(), dropProductionDebug()],
  server: { allowedHosts: true },
  build: { outDir: 'dist', sourcemap: false, minify: 'esbuild' },
})
