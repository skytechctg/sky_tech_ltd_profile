import { siteConfig } from "@/config/site";
import { ImageResponse } from "next/og";

export const alt =
  "Sky Tech Ltd — Web, Software & IT Services in Bangladesh";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const domain = siteConfig.url.replace(/^https?:\/\//, "");

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          position: "relative",
          width: "100%",
          height: "100%",
          padding: "72px 80px",
          flexDirection: "column",
          justifyContent: "center",
          background: "linear-gradient(135deg, #4a6cf7 0%, #1d2430 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-160px",
            right: "-120px",
            width: "460px",
            height: "460px",
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.10)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-220px",
            left: "-80px",
            width: "420px",
            height: "420px",
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.07)",
          }}
        />
        <div
          style={{
            display: "flex",
            fontSize: "26px",
            fontWeight: 700,
            letterSpacing: "8px",
            textTransform: "uppercase",
            opacity: 0.85,
          }}
        >
          Sky Tech Ltd
        </div>
        <div
          style={{
            display: "flex",
            marginTop: "28px",
            fontSize: "88px",
            lineHeight: 1.05,
            fontWeight: 800,
          }}
        >
          SkyTech Ltd
        </div>
        <div
          style={{
            display: "flex",
            marginTop: "24px",
            fontSize: "34px",
            lineHeight: 1.4,
            opacity: 0.92,
          }}
        >
          Web Development · Software · E-commerce · IT Support
        </div>
        <div
          style={{
            display: "flex",
            marginTop: "48px",
            fontSize: "26px",
            opacity: 0.75,
          }}
        >
          {`Chattogram, Bangladesh — ${domain}`}
        </div>
      </div>
    ),
    { ...size },
  );
}
