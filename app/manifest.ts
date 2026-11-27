import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Gabriel Yan | Engenharia de Software & Desenvolvimento Web",
    short_name: "gabrielyan.dev",
    description:
      "Portfólio profissional de Gabriel Yan — Sistemas Web Sob Medida, Dashboards, PWAs e Landing Pages de Alta Conversão.",
    start_url: "/",
    display: "standalone",
    background_color: "#09090b",
    theme_color: "#09090b",
    icons: [
      {
        src: "/assets/favicon.png",
        sizes: "192x192",
        type: "image/png"
      }
    ]
  };
}
