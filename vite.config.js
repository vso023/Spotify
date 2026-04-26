import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '', '')
  
  return {
    plugins: [react()],
    server: {
      proxy: {
        '/spotify': {
          target: 'https://api.spotify.com/v1',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/spotify/, ''),
          headers: {
            Authorization: `Bearer ${env.VITE_SPOTIFY_TOKEN}`,
          },
        },
      },
    },
  }
})