import { defineConfig, loadEnv, transformWithEsbuild } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  // Preserve CRA's explicitly public variable namespace; never expose all of process.env.
  const env = loadEnv(mode, process.cwd(), 'REACT_APP_');
  const known = { REACT_APP_DISABLE_DEV_TOOLS: '', REACT_APP_GA4_ID: '', REACT_APP_SECURITY_LOG_ENDPOINT: '', ...env };
  const publicEnv = Object.fromEntries(Object.entries(known).map(([key, value]) =>
    ['process.env.' + key, JSON.stringify(value)]));
  return {
    plugins: [
      { name: 'legacy-jsx-in-js', enforce: 'pre', async transform(code, id) {
        if (/\/src\/.*\.js$/.test(id)) return transformWithEsbuild(code, id, { loader: 'jsx', jsx: 'automatic' });
      } },
      react(),
    ],
    define: { ...publicEnv, 'process.env.PUBLIC_URL': JSON.stringify(''), 'process.env.REACT_APP_GA4_ID': JSON.stringify(env.REACT_APP_GA4_ID || '') },
    optimizeDeps: { esbuildOptions: { loader: { '.js': 'jsx' } } },
    build: { outDir: 'build', emptyOutDir: true },
    server: { host: '127.0.0.1', port: 3000, strictPort: true },
  };
});
