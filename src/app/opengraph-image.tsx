import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `Premium ${site.product} Supplier`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "linear-gradient(135deg,#090b0a 40%,#0f5c45)", color: "#f2efe6" }}>
        <div style={{ fontSize: 34, color: "#d2ae66" }}>{site.name}</div>
        <div style={{ fontSize: 76, marginTop: 24 }}>{`Premium ${site.product} Supplier`}</div>
      </div>
    ),
    size,
  );
}
