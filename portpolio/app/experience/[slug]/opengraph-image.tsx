import { ImageResponse } from "next/og";
import { experienceCases, profile } from "@/lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

interface OgImageProps {
  params: Promise<{ slug: string }>;
}

export async function generateAlt({ params }: OgImageProps): Promise<string> {
  const { slug } = await params;
  const entry = profile.experience.find((e) => e.slug === slug);
  return entry ? `${entry.role} at ${entry.company}` : "Experience case study";
}

/** Per-role share card for experience case-study URLs. */
export default async function OpengraphImage({ params }: OgImageProps) {
  const { slug } = await params;
  const entry = profile.experience.find((e) => e.slug === slug);
  const caseStudy = experienceCases.find((c) => c.slug === slug);
  const headline = entry
    ? `${entry.role} at ${entry.company}`
    : "Experience case study";
  const lead = caseStudy?.outcomes.slice(0, 3) ?? [];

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
          background:
            "linear-gradient(135deg, #0b1220 0%, #10203a 60%, #004f90 160%)",
          color: "#e6edf7",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 28,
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
          Experience case study
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: headline.length > 40 ? 58 : 68,
              fontWeight: 700,
              letterSpacing: -1,
              lineHeight: 1.08,
              maxWidth: 1020,
            }}
          >
            {headline}
          </div>
          {entry && (
            <div style={{ fontSize: 30, color: "#9aa8bd" }}>
              {entry.location} · {entry.dates}
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            gap: 12,
            fontSize: 24,
            color: "#9aa8bd",
            flexWrap: "wrap",
          }}
        >
          {lead.map((outcome) => (
            <span
              key={outcome}
              style={{
                border: "2px solid #1e293b",
                borderRadius: 10,
                padding: "6px 18px",
                display: "flex",
              }}
            >
              {outcome}
            </span>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
