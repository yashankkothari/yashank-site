import { footerConfig, siteConfig } from "@/config/site";

const domain = new URL(siteConfig.meta.url).host;

export const openGraphConfig = {
  locationLabel: "Mumbai, India",
  // Resolved light-theme tokens for the image renderer, which has no CSS cascade.
  colors: {
    background: "#fdfefa",
    foreground: "#18223b",
    mutedForeground: "#56607b",
    primary: "#174bff",
    border: "#d4dbef",
  },
  skills: ["Airflow", "dbt", "Oracle PL/SQL", "Snowflake", "RAG"],
  // PNG rendition of the footer garden, since the OG rasterizer omits WebP.
  artwork: {
    src: "/images/og/garden.png",
    width: footerConfig.artwork.width,
    height: footerConfig.artwork.height,
  },
  routes: {
    project: {
      eyebrow: "Project case study",
      footer: `${domain}/portfolio`,
    },
  },
};
