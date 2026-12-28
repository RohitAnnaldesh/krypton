import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "KRYPTON — Digital Technology & Web Development Studio",
    short_name: "KRYPTON",
    description: "World-class digital technology & web development studio engineering exceptional digital products.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#071630",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
