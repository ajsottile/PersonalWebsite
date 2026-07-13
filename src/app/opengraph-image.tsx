import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";
export const alt = "Anthony Sottile | Senior Data Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [dashboardData, logoData] = await Promise.all([
    readFile(join(process.cwd(), "public/dashboard1.png")),
    readFile(join(process.cwd(), "public/PersonalLogo.png")),
  ]);

  const dashboardSrc = `data:image/png;base64,${dashboardData.toString("base64")}`;
  const logoSrc = `data:image/png;base64,${logoData.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: "#0D0D0D",
          overflow: "hidden",
        }}
      >
        {/* Dashboard hero background */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={dashboardSrc}
          alt=""
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
          }}
        />

        {/* Dark overlay for logo readability */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, rgba(13,13,13,0.55) 0%, rgba(26,26,46,0.35) 50%, rgba(13,13,13,0.65) 100%)",
            display: "flex",
          }}
        />

        {/* Logo + title */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
            padding: 48,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoSrc}
            alt="AJ Sottile"
            style={{
              width: 520,
              height: "auto",
              objectFit: "contain",
              mixBlendMode: "screen",
            }}
          />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
            }}
          >
            <div
              style={{
                fontSize: 36,
                fontWeight: 700,
                color: "#FFFFFF",
                letterSpacing: "-0.02em",
              }}
            >
              Anthony Sottile
            </div>
            <div
              style={{
                fontSize: 22,
                fontWeight: 500,
                color: "#D4775B",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              Senior Data Engineer
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
