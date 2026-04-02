import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ayush Raj Gupta Portfolio",
    short_name: "Ayush Portfolio",
    description: "GenAI Backend Developer portfolio with projects, experience, and skills.",
    start_url: "/",
    display: "standalone",
    background_color: "#04040e",
    theme_color: "#7c5cfc",
    icons: [
      {
        src: "/logo.svg",
        type: "image/svg+xml",
        sizes: "any",
      },
      {
        src: "/favicon.ico",
        type: "image/x-icon",
        sizes: "any",
      },
    ],
  };
}
