/** Web app manifest fields (paths are origin-relative). */
export const PWA_MANIFEST = {
  id: "/",
  name: "Solar Terms — 二十四节气",
  short_name: "Solar Terms",
  description:
    "Today's Chinese solar term (节气) and all twenty-four terms of the traditional lunisolar calendar.",
  start_url: "/",
  scope: "/",
  display: "standalone" as const,
  orientation: "portrait" as const,
  background_color: "#f5f0e6",
  theme_color: "#f5f0e6",
  categories: ["education", "lifestyle"],
  icons: [
    {
      src: "/icon.svg",
      sizes: "any",
      type: "image/svg+xml",
      purpose: "any",
    },
    {
      src: "/icon-192.png",
      sizes: "192x192",
      type: "image/png",
      purpose: "any",
    },
    {
      src: "/icon-512.png",
      sizes: "512x512",
      type: "image/png",
      purpose: "any",
    },
    {
      src: "/icon-512.png",
      sizes: "512x512",
      type: "image/png",
      purpose: "maskable",
    },
  ],
};
