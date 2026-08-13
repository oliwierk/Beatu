import { ImageResponse } from "next/og";

export const alt = "Studio Urody Natalia Bogusz — kosmetologia estetyczna, Pyrzyce i Banie";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          background: "#f4f1ec",
          color: "#16181d",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", fontSize: 26, letterSpacing: 10 }}>
          <span>STUDIO URODY</span>
          <span style={{ borderTop: "2px solid #16181d", paddingTop: 8, marginTop: 8 }}>
            NATALIA BOGUSZ
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 104, lineHeight: 1 }}>
          <span style={{ color: "#b7303c" }}>TWOJA SKÓRA</span>
          <span>ZASŁUGUJE</span>
          <span style={{ color: "#b7303c" }}>NA WIĘCEJ</span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#75726c" }}>
          <span>Kosmetologia · Trychologia · Podologia</span>
          <span>Pyrzyce · Banie</span>
        </div>
      </div>
    ),
    size,
  );
}
