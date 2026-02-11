import { build, defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import {resolve} from 'path'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  build:{
    rollupOptions:{
        input:{
            main: resolve(__dirname,'index.html'),
            about: resolve(__dirname,'pages/about.html'),
            contact: resolve(__dirname,'pages/contact.html'),
            estructuras: resolve(__dirname,'pages/estructuras.html'),
            atm: resolve(__dirname,'pages/atm.html'),
            practica: resolve(__dirname,'pages/practica.html'),
            }
        }
    }
})

