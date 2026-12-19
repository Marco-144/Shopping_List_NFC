import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./styles/tokens.css"
import "./style.css"
import App from "./App.tsx"

const container = document.getElementById('app') ?? document.getElementById('root')

if (!container) {
    throw new Error("No se encontró el contenedor raíz (#app o #root) en index.html")
}

createRoot(container).render(
    <StrictMode>
        <App />
    </StrictMode>
)

/* 
    Al buscar #app o #root, tu index.html probablemente tiene <div id="app"></div>. Verificar ambos evita un fallo silencioso.

    <StrictMode>: en desarrollo ejecuta ciertos chequeos extra (como detectar efectos impuros). Es ideal para validar que nuestro CRUD y localStorage no dependan de efectos dobles.
*/