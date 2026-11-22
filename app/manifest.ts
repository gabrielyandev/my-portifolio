import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Gabriel Yan | Engenharia de Software & Desenvolvimento Web",
    short_name: "gabrielyan.dev",
    description:
      "Portfólio profissional de Gabriel Yan — Sistemas Web Sob Medida, Dashboards, PWAs e Landing Pages de Alta Conversão.",
    start_url: "/",
    display: "standalone",
    background_color: "#090714",
    theme_color: "#8b5cf6",
    icons: [
      {
        src: "/assets/favicon.png",
        sizes: "192x192",
        type: "image/png"
      }
    ]
  };
}
