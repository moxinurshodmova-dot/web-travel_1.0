import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/web-travel_1.0/', // Bu yerga GitHub-dagi repozitoriyangiz nomini yozing (masalan, '/my-travel-app/')
})