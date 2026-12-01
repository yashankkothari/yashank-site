/* eslint-disable @next/next/no-img-element -- ImageResponse renders embedded images directly. */
import { openGraphConfig } from "@/config/opengraph";
import { heroConfig } from "@/config/hero";
import { siteConfig } from "@/config/site";
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";
export const alt = `${siteConfig.personal.fullName}, data engineer in ${openGraphConfig.locationLabel}, above a data pipeline graph`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const SERIF = "Instrument Serif";
const SANS = "Geist";
const MONO = "Geist Mono";
const { colors, pipeline } = openGraphConfig;
const domain = new URL(siteConfig.meta.url).host;

const [serif, sans, mono, monogram] = await Promise.all([
  readFile(path.join(process.cwd(), "lib/fonts/InstrumentSerif-Regular.ttf")),
  readFile(path.join(process.cwd(), "lib/fonts/Geist-Regular.ttf")),
  readFile(path.join(process.cwd(), "lib/fonts/GeistMono-Regular.ttf")),
  readFile(path.join(process.cwd(), "public/images/profile-monogram.svg"), "utf8"),
]);

// The monogram SVG paints with currentColor, which the rasterizer can't resolve.
const monogramSrc = `data:image/svg+xml;base64,${Buffer.from(
  monogram.replaceAll("currentColor", colors.primary),
).toString("base64")}`;

const FRAME = 64;
const PANEL_TOP = 384;

// Pipeline graph: five columns, the middle one splits into two parallel checks.
const NODE_W = 164;
const NODE_H = 54;
const COLS = [100, 300, 500, 700, 900];
const ROW_MAIN = 486;
const ROW_UP = 432;
const ROW_DOWN = 540;

const nodes = [
  { label: pipeline.tasks[0], x: COLS[0], y: ROW_MAIN },
  { label: pipeline.tasks[1], x: COLS[1], y: ROW_MAIN },
  { label: pipeline.tasks[2], x: COLS[2], y: ROW_UP },
  { label: pipeline.tasks[3], x: COLS[2], y: ROW_DOWN },
  { label: pipeline.tasks[4], x: COLS[3], y: ROW_MAIN },
  { label: pipeline.tasks[5], x: COLS[4], y: ROW_MAIN, final: true },
];

const right = (x: number) => x + NODE_W;
const curve = (x1: number, y1: number, x2: number, y2: number) => {
  const mid = (x1 + x2) / 2;
  return `M${x1} ${y1} C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}`;
};
const edges: [number, number, number, number][] = [
  [right(COLS[0]), ROW_MAIN, COLS[1], ROW_MAIN],
  [right(COLS[1]), ROW_MAIN, COLS[2], ROW_UP],
  [right(COLS[1]), ROW_MAIN, COLS[2], ROW_DOWN],
  [right(COLS[2]), ROW_UP, COLS[3], ROW_MAIN],
  [right(COLS[2]), ROW_DOWN, COLS[3], ROW_MAIN],
  [right(COLS[3]), ROW_MAIN, COLS[4], ROW_MAIN],
];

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

        {/* Graph canvas: dotted, like a DAG view. */}
        <div
          style={{
            display: "flex",
            position: "absolute",
            top: PANEL_TOP,
            bottom: 0,
            left: FRAME + 2,
            right: FRAME + 2,
            borderTop: `2px dashed ${colors.border}`,
            backgroundColor: colors.panel,
            backgroundImage: `radial-gradient(${colors.border} 1.4px, transparent 1.4px)`,
            backgroundSize: "18px 18px",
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

        {/* Name block */}
        <div
          style={{
            display: "flex",
            position: "absolute",
            top: 112,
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

        {/* Graph header */}
        <div
          style={{
            display: "flex",
            position: "absolute",
            top: PANEL_TOP + 16,
            left: FRAME + 32,
            right: FRAME + 32,
            justifyContent: "space-between",
            fontFamily: MONO,
            fontSize: 17,
            color: colors.mutedForeground,
          }}
        >
          <span>{pipeline.name}</span>
          <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              style={{ display: "flex", width: 10, height: 10, borderRadius: 5, backgroundColor: colors.success }}
            />
            {pipeline.status}
          </span>
        </div>

        {/* Edges */}
        <svg
          width={size.width}
          height={size.height}
          viewBox={`0 0 ${size.width} ${size.height}`}
          style={{ position: "absolute", left: 0, top: 0 }}
        >
          {edges.map(([x1, y1, x2, y2]) => (
            <path
              key={`${x1}-${y1}-${x2}-${y2}`}
              d={curve(x1, y1, x2 - 7, y2)}
              stroke={colors.primary}
              strokeWidth={2.5}
              fill="none"
            />
          ))}
          {edges.map(([, , x2, y2], index) => (
            <path
              key={`arrow-${index}`}
              d={`M${x2 - 9} ${y2 - 6} L${x2} ${y2} L${x2 - 9} ${y2 + 6} Z`}
              fill={colors.primary}
            />
          ))}
        </svg>

        {/* Task nodes */}
        {nodes.map((node) => (
          <div
            key={node.label}
            style={{
              display: "flex",
              position: "absolute",
              left: node.x,
              top: node.y - NODE_H / 2,
              width: NODE_W,
              height: NODE_H,
              alignItems: "center",
              gap: 10,
              paddingLeft: 14,
              borderRadius: 10,
              border: `2px solid ${node.final ? colors.primary : colors.nodeBorder}`,
              backgroundColor: node.final ? colors.primary : "#ffffff",
              color: node.final ? "#ffffff" : colors.foreground,
              fontFamily: MONO,
              fontSize: 18,
            }}
          >
            <span
              style={{
                display: "flex",
                width: 10,
                height: 10,
                borderRadius: 3,
                backgroundColor: node.final ? "#ffffff" : colors.success,
              }}
            />
            {node.label}
          </div>
        ))}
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
