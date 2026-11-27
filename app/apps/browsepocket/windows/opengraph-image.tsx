import { ImageResponse } from "next/og";
import { getWindowsApp } from "@/lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default async function WindowsOgImage() {
  const app = await getWindowsApp("browsepocket");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0f172a",
          color: "#f8fafc",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, color: "#94a3b8" }}>SOUMOSTER APPS</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1 }}>{app.name}</div>
          <div style={{ marginTop: 20, fontSize: 32, color: app.accent.dark }}>{app.tagline}</div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#94a3b8" }}>No account · No ads · On this PC</div>
      </div>
    ),
    size,
  );
}
