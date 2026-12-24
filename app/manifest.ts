import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ben-SIP - UPT Puskesmas Benjeng",
    short_name: "Ben-SIP",
    description: "Sistem Pemantauan Mandiri Diabetes Melitus & Hipertensi",
    start_url: "/login",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      {
        src: "/Lambang_Puskesmas.webp",
        type: "image/webp",
        purpose: "any",
      },
    ],
  };
}
