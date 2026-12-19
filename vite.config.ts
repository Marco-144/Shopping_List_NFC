import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
    plugins: [
        react(),
        VitePWA({
            registerType: "autoUpdate",
            includeAssets: ["icons.svg"],
            manifest: {
                name: "Shopping NFC",
                short_name: "Shopping NFC",
                display: "standalone",
                start_url: "/",
                theme_color: "#2f5241",
                background_color: "#f7f6f2",
                icons: [
                    { src: "pwa-192.png", sizes: "192x192", type: "image/png" },
                    { src: "pwa-512.png", sizes: "192x192", type: "image/png" }
                ]
            }
        })
    ]
})