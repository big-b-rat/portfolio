import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

export default defineConfig({
    // "/" locally; `npm run deploy` sets BASE_PATH=/portfolio/ (the GitHub Pages subpath).
    base: process.env.BASE_PATH || "/",
    plugins: [react()],
    server: { port: 5173 },
    preview: { port: 4173 },
})
