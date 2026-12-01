import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// Relative base: the same build works at likane.github.io/rdanar/ (testing)
// and at robindanar.com/ (production).
export default defineConfig({
  base: './',
  plugins: [tailwindcss()],
})
