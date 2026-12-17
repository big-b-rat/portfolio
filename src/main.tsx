import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "@fontsource/ibm-plex-mono/latin-400.css"
import "@fontsource/ibm-plex-sans/latin-400.css"
import "@fontsource/poppins/latin-400.css"
import "@fontsource/funnel-sans/latin-400.css"
import "@fontsource/vujahday-script/latin-400.css"
import "./styles/fonts.css"
import "./styles/global.css"
import App from "./App"
import { startAnalytics } from "./lib/analytics"

startAnalytics()

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <App />
    </StrictMode>
)
