import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Carrega as variáveis de ambiente baseadas no modo atual (development/production)
  // O terceiro argumento '' garante que carregue todas as variáveis, não apenas as com prefixo VITE_
  const env = loadEnv(mode, '.', '');

  return {
    plugins: [react()],
    build: {
      outDir: 'dist',
    },
    define: {
      // Garante que process.env.API_KEY seja substituído pelo valor real durante o build
      'process.env.API_KEY': JSON.stringify(env.API_KEY),
      // Evita erro de "process is not defined" no navegador para outras chamadas
      'process.env': {}
    }
  }
})