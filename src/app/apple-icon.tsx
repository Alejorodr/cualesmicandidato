import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 180,
          height: 180,
          borderRadius: 38,
          background: "#2C2418",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            fontSize: 118,
            fontWeight: 700,
            color: "#C07B14",
            lineHeight: 1,
            fontFamily: "serif",
            marginTop: 10,
          }}
        >
          ?
        </span>
      </div>
    ),
    { ...size }
  );
}
