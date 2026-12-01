/* eslint-disable @next/next/no-img-element -- ImageResponse renders embedded images directly. */
import { openGraphConfig } from "@/config/opengraph";
import { heroConfig } from "@/config/hero";
import { siteConfig } from "@/config/site";
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";
export const alt = `${siteConfig.personal.fullName}, data engineer in ${openGraphConfig.locationLabel}, above a paper-cut flower garden`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const SERIF = "Instrument Serif";
const SANS = "Geist";
const MONO = "Geist Mono";
const { colors, artwork } = openGraphConfig;
const domain = new URL(siteConfig.meta.url).host;

const [serif, sans, mono, garden, monogram] = await Promise.all([
  readFile(path.join(process.cwd(), "lib/fonts/InstrumentSerif-Regular.ttf")),
  readFile(path.join(process.cwd(), "lib/fonts/Geist-Regular.ttf")),
  readFile(path.join(process.cwd(), "lib/fonts/GeistMono-Regular.ttf")),
  readFile(path.join(process.cwd(), "public", artwork.src), "base64"),
  readFile(path.join(process.cwd(), "public/images/profile-monogram.svg"), "utf8"),
]);

// The monogram SVG paints with currentColor, which the rasterizer can't resolve.
const monogramSrc = `data:image/svg+xml;base64,${Buffer.from(
  monogram.replaceAll("currentColor", colors.primary),
).toString("base64")}`;

const gardenHeight = Math.round((size.width * artwork.height) / artwork.width);
const FRAME = 64;

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          position: "relative",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          backgroundColor: colors.background,
          backgroundImage: `radial-gradient(${colors.border} 1.4px, transparent 1.4px)`,
          backgroundSize: "22px 22px",
          color: colors.foreground,
          fontFamily: SANS,
        }}
      >
        {/* The page column: cream panel between dashed rules, like the site. */}
        <div
          style={{
            display: "flex",
            position: "absolute",
            top: 0,
            bottom: 0,
            left: FRAME,
            right: FRAME,
            backgroundColor: colors.background,
            borderLeft: `2px dashed ${colors.border}`,
            borderRight: `2px dashed ${colors.border}`,
          }}
        />
        <div
          style={{
            display: "flex",
            position: "absolute",
            top: 78,
            left: FRAME,
            right: FRAME,
            borderTop: `2px dashed ${colors.border}`,
          }}
        />

        {/* Top labels */}
        <div
          style={{
            display: "flex",
            position: "absolute",
            top: 30,
            left: FRAME + 32,
            right: FRAME + 32,
            justifyContent: "space-between",
            fontFamily: MONO,
            fontSize: 20,
            letterSpacing: 1,
            color: colors.mutedForeground,
          }}
        >
          <span>{domain}</span>
          <span>{openGraphConfig.locationLabel}</span>
        </div>

        <img
          src={`data:image/png;base64,${garden}`}
          alt=""
          width={size.width}
          height={gardenHeight}
          style={{ position: "absolute", left: 0, top: 318 }}
        />

        {/* Name block */}
        <div
          style={{
            display: "flex",
            position: "absolute",
            top: 120,
            left: FRAME + 40,
            right: FRAME + 40,
            alignItems: "center",
            gap: 28,
          }}
        >
          <img src={monogramSrc} alt="" width={150} height={150} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontFamily: SERIF,
                fontSize: 118,
                lineHeight: 1,
                letterSpacing: -1.5,
                color: colors.primary,
              }}
            >
              {siteConfig.personal.fullName}
            </div>
            <div style={{ display: "flex", marginTop: 14, fontSize: 34, lineHeight: 1.2 }}>
              {heroConfig.headline}
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 14,
                fontFamily: MONO,
                fontSize: 19,
                letterSpacing: 0.5,
                color: colors.mutedForeground,
              }}
            >
              {openGraphConfig.skills.join("  ·  ")}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: SERIF, data: serif, style: "normal", weight: 400 },
        { name: SANS, data: sans, style: "normal", weight: 400 },
        { name: MONO, data: mono, style: "normal", weight: 400 },
      ],
    },
  );
}
