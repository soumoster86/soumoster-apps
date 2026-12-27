import { ImageResponse } from "next/og";

export const alt = "The Pocket ecosystem: small apps that hand things to each other";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const chain = [
  { name: "FeedPocket", colour: "#FFB4AB" },
  { name: "AIPocket", colour: "#E2B6FF" },
  { name: "NotesPocket", colour: "#8FD5B5" },
];

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#0f172a",
          color: "#f8fafc",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", fontSize: 72, fontWeight: 700, lineHeight: 1.1 }}>
          Small apps that hand things to each other
        </div>
        <div style={{ display: "flex", alignItems: "center", marginTop: 56 }}>
          {chain.map((app, index) => (
            <div key={app.name} style={{ display: "flex", alignItems: "center" }}>
              {index > 0 ? <div style={{ display: "flex", width: 72, height: 3, background: chain[index - 1]!.colour }} /> : null}
              <div
                style={{
                  display: "flex",
                  border: `3px solid ${app.colour}`,
                  borderRadius: 24,
                  padding: "18px 28px",
                  fontSize: 34,
                  color: app.colour,
                }}
              >
                {app.name}
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", marginTop: 48, fontSize: 28, color: "#94a3b8" }}>SouMoster Apps for Android</div>
      </div>
    ),
    size,
  );
}
