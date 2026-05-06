import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/Book_Recommendation_Website/',
  plugins: [react()],
})
