import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import pwa from './pwa-plugin.js'
export default defineConfig({
plugins: [react(), pwa()],
base: '/Personal_Habit_Tracker___ReactJS/',
})
