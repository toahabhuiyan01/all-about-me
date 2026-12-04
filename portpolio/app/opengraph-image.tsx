import { ImageResponse } from "next/og";
import { profile } from "@/lib/content";

export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Social share card, generated at build time by Next (no runtime cost).
 * twitter-image.tsx re-exports this so X gets the same picture.
 */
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
          padding: 72,
          background: "linear-gradient(135deg, #0b1220 0%, #10203a 60%, #004f90 160%)",
          color: "#e6edf7",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 30,
            color: "#7db9f5",
            textTransform: "uppercase",
            letterSpacing: 4,
          }}
        >
          <div
            style={{
              width: 56,
              height: 6,
              borderRadius: 3,
              background: "#7db9f5",
            }}
          />
          {profile.title}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -2 }}>
            {profile.name}
          </div>
          <div style={{ fontSize: 36, color: "#9aa8bd", maxWidth: 980 }}>
            {profile.pitch}
          </div>
        </div>

        <div style={{ display: "flex", gap: 14, fontSize: 26, color: "#9aa8bd" }}>
          <span
            style={{
              border: "2px solid #1e293b",
              borderRadius: 999,
              padding: "8px 24px",
              display: "flex",
            }}
          >
            {profile.yearsExperience}+ years
          </span>
          <span
            style={{
              border: "2px solid #1e293b",
              borderRadius: 999,
              padding: "8px 24px",
              display: "flex",
            }}
          >
            {profile.location}
          </span>
          <span
            style={{
              border: "2px solid #1e293b",
              borderRadius: 999,
              padding: "8px 24px",
              display: "flex",
            }}
          >
            Open to {profile.openTo}
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
