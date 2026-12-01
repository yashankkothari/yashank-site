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
    nodeBorder: "#b8c6f2",
    panel: "#f6f8fd",
    success: "#1f9d55",
  },
  skills: ["Airflow", "dbt", "Oracle PL/SQL", "Snowflake", "RAG"],
  // The home image's pipeline graph: six task names and a run line.
  pipeline: {
    name: "dag: daily_reporting",
    status: "6/6 tasks succeeded",
    tasks: ["oracle_src", "extract_gcs", "dq_checks", "schema_diff", "dbt_build", "reconcile"],
  },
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
