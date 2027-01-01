import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FONT_STACK } from "../lib/constants";

interface ThumbnailProps {
  image: string;
  imagePosition: string;
  badge: string;
  /** First headline line, in white. */
  setup: string;
  setupSize: number;
  /** Second headline line, in gold. */
  punch: string;
  punchSize: number;
}

/** 1080x1920 cover. Children sit over the lower third. */
export const StoryThumbnail: React.FC<ThumbnailProps & { children: React.ReactNode }> = ({
  image,
  imagePosition,
  badge,
  setup,
  setupSize,
  punch,
  punchSize,
  children,
}) => (
    <AbsoluteFill style={{ backgroundColor: "#05070E", overflow: "hidden" }}>
      {/* 3D Scene Background */}
      <Img
        src={staticFile(image)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: imagePosition,
          filter: "contrast(1.15) brightness(0.95)",
        }}
      />

      {/* Top & Bottom Cinematic Gradient Overlays */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: 620,
          background:
            "linear-gradient(180deg, rgba(3,5,12,0.96) 0%, rgba(3,5,12,0.7) 65%, rgba(3,5,12,0) 100%)",
          zIndex: 5,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: 1080,
          height: 600,
          background:
            "linear-gradient(0deg, rgba(3,5,12,0.96) 0%, rgba(3,5,12,0.7) 60%, rgba(3,5,12,0) 100%)",
          zIndex: 5,
        }}
      />

      {/* Upper-Third Two-Tone Headline Lockup */}
      <div
        style={{
          position: "absolute",
          top: 100,
          left: 0,
          width: 1080,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          zIndex: 20,
        }}
      >
        {/* Red Pill Badge */}
        <div
          style={{
            background: "#FF3B30",
            color: "#FFFFFF",
            fontFamily: FONT_STACK,
            fontSize: 28,
            fontWeight: 900,
            padding: "12px 36px",
            borderRadius: 50,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            boxShadow: "0 10px 35px rgba(255, 59, 48, 0.75)",
            marginBottom: 20,
            border: "2px solid rgba(255, 255, 255, 0.5)",
          }}
        >
          {badge}
        </div>

        {/* Line 1: White Setup */}
        <div
          style={{
            fontFamily: FONT_STACK,
            fontSize: setupSize,
            fontWeight: 900,
            color: "#FFFFFF",
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            textTransform: "uppercase",
            WebkitTextStroke: "16px #000000",
            paintOrder: "stroke fill",
            textShadow: "0 14px 28px rgba(0,0,0,0.95)",
            padding: "0 40px",
          }}
        >
          {setup}
        </div>

        {/* Line 2: Golden Amber Punch */}
        <div
          style={{
            fontFamily: FONT_STACK,
            fontSize: punchSize,
            fontWeight: 900,
            color: "#FFD700",
            lineHeight: 1.05,
            letterSpacing: "-0.01em",
            textTransform: "uppercase",
            WebkitTextStroke: "18px #000000",
            paintOrder: "stroke fill",
            textShadow: "0 16px 32px rgba(0,0,0,0.95)",
            padding: "0 30px",
            marginTop: 4,
          }}
        >
          {punch}
        </div>
      </div>

      {children}
    </AbsoluteFill>
);

/** 1280x720 cover. */
export const StoryThumbnailLandscape: React.FC<ThumbnailProps> = ({
  image,
  imagePosition,
  badge,
  setup,
  setupSize,
  punch,
  punchSize,
}) => (
    <AbsoluteFill style={{ backgroundColor: "#05070E", overflow: "hidden" }}>
      <Img
        src={staticFile(image)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: imagePosition,
          filter: "contrast(1.15) brightness(0.95)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(90deg, rgba(3,5,12,0.95) 0%, rgba(3,5,12,0.65) 50%, rgba(3,5,12,0.2) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 120,
          maxWidth: 700,
          display: "flex",
          flexDirection: "column",
          gap: 16,
          zIndex: 10,
        }}
      >
        <div
          style={{
            alignSelf: "flex-start",
            background: "#FF3B30",
            color: "#FFFFFF",
            fontFamily: FONT_STACK,
            fontSize: 20,
            fontWeight: 900,
            padding: "8px 24px",
            borderRadius: 30,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            border: "2px solid rgba(255, 255, 255, 0.4)",
          }}
        >
          {badge}
        </div>
        <div
          style={{
            fontFamily: FONT_STACK,
            fontSize: setupSize,
            fontWeight: 900,
            color: "#FFFFFF",
            lineHeight: 1.1,
            WebkitTextStroke: "12px #000000",
            paintOrder: "stroke fill",
          }}
        >
          {setup}
        </div>
        <div
          style={{
            fontFamily: FONT_STACK,
            fontSize: punchSize,
            fontWeight: 900,
            color: "#FFD700",
            lineHeight: 1.1,
            WebkitTextStroke: "14px #000000",
            paintOrder: "stroke fill",
          }}
        >
          {punch}
        </div>
      </div>
    </AbsoluteFill>
);

/** Photo and fact card at the bottom of a vertical cover. */
export const ProofCard: React.FC<{
  image: string;
  imageWidth: number;
  imageHeight: number;
  border: string;
  label: string;
  labelColor: string;
  value: string;
  valueColor: string;
  valueSize: number;
  note: string;
}> = ({ image, imageWidth, imageHeight, border, label, labelColor, value, valueColor, valueSize, note }) => (
      <div
        style={{
          position: "absolute",
          bottom: 180,
          left: 80,
          display: "flex",
          alignItems: "center",
          gap: 20,
          background: "rgba(5, 7, 14, 0.92)",
          padding: "16px 24px",
          borderRadius: 20,
          border: `2px solid ${border}`,
          boxShadow: "0 20px 40px rgba(0,0,0,0.8)",
          zIndex: 20,
        }}
      >
        <Img
          src={staticFile(image)}
          style={{
            width: imageWidth,
            height: imageHeight,
            objectFit: "cover",
            borderRadius: 12,
            border: "2px solid #FFFFFF",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              fontFamily: FONT_STACK,
              fontSize: 20,
              color: labelColor,
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            {label}
          </span>
          <span
            style={{
              fontFamily: FONT_STACK,
              fontSize: valueSize,
              color: valueColor,
              fontWeight: 900,
            }}
          >
            {value}
          </span>
          <span
            style={{
              fontFamily: FONT_STACK,
              fontSize: 18,
              color: "#A0AEC0",
              fontWeight: 600,
            }}
          >
            {note}
          </span>
        </div>
      </div>
);
