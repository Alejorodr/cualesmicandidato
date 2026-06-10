import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 6,
          background: "#2C2418",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: "#C07B14",
            lineHeight: 1,
            fontFamily: "serif",
            marginTop: 2,
          }}
        >
          ?
        </span>
      </div>
    ),
    { ...size }
  );
}
