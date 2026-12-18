import { ImageResponse } from "next/og";
import { decode } from "@/lib/share";
import { report } from "@/lib/engine";
import { money } from "@/app/results";
export const alt = "Meterline annual savings estimate";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const l = decode(id);
  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        background: "#163d32",
        color: "white",
        padding: 70,
      }}
    >
      <div style={{ fontSize: 36 }}>meterline.</div>
      <div style={{ fontSize: 120, color: "#b2f2cf", marginTop: 55 }}>
        {l ? money(report(l).annual) : "Report unavailable"}
      </div>
      <div style={{ fontSize: 40 }}>Potential annual LLM savings</div>
      <div style={{ fontSize: 25, marginTop: 35 }}>
        Deterministic estimate · USD · review quality before switching
      </div>
    </div>,
    size,
  );
}
