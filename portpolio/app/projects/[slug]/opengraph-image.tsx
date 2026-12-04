import { ImageResponse } from "next/og";
import { getProject, projects } from "@/lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

interface OgImageProps {
  params: Promise<{ slug: string }>;
}

export async function generateAlt({ params }: OgImageProps): Promise<string> {
  const { slug } = await params;
  return getProject(slug)?.title ?? "Project case study";
}

/** Per-project share card, one generated image per case-study URL. */
export default async function OpengraphImage({ params }: OgImageProps) {
  const { slug } = await params;
  const project = getProject(slug) ?? projects[0];

  const statusLabel =
    project.status === "live"
      ? "Live"
      : project.status === "pre-launch"
        ? "Pre-launch"
        : "Learning project";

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
          Case study · {statusLabel}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: project.title.length > 40 ? 64 : 76,
              fontWeight: 700,
              letterSpacing: -1,
              lineHeight: 1.05,
            }}
          >
            {project.title}
          </div>
          <div style={{ fontSize: 32, color: "#9aa8bd", maxWidth: 1000 }}>
            {project.oneLiner}
          </div>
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
          {project.techStack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              style={{
                border: "2px solid #1e293b",
                borderRadius: 10,
                padding: "6px 18px",
                display: "flex",
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
