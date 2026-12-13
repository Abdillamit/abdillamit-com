import { ImageResponse } from "next/og"

import { marquee, owner } from "@/lib/site"

// The picture that LinkedIn, Telegram and others show next to a shared link.
// Latin text only, because the default font of next/og has no Cyrillic.
export const alt = `${owner.name} — Full-Stack Software Engineer`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "radial-gradient(circle at 78% 40%, #3a2416 0%, #0b0b0a 55%)",
          color: "#eeebe4",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 4, color: "#ffa552" }}>
          [ BISHKEK · UTC+6 ]
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 700, lineHeight: 1.02 }}>Abdillamit</div>
          <div style={{ fontSize: 92, fontWeight: 700, lineHeight: 1.02 }}>Mamytov</div>
          <div style={{ marginTop: 28, fontSize: 40, color: "#a9a59b" }}>
            Full-Stack Software Engineer
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
          {marquee.slice(0, 8).map(item => (
            <div
              key={item}
              style={{
                display: "flex",
                padding: "8px 18px",
                border: "1px solid #3a3833",
                borderRadius: 999,
                fontSize: 24,
                color: "#eeebe4",
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  )
}
