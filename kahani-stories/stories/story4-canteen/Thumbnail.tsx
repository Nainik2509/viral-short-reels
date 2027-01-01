import React from "react";
import { FONT_STACK } from "../../src/lib/constants";
import { StoryThumbnail, StoryThumbnailLandscape } from "../../src/story/StoryThumbnail";

export const Story4Thumbnail: React.FC = () => (
  <StoryThumbnail
    image="canteen/scene_canteen_riddle.jpg"
    imagePosition="center 30%"
    badge="🧠 VIRAL MATH RIDDLE • 99% FAIL"
    setup="₹90 MEIN KITNI"
    setupSize={68}
    punch="COLD DRINKS PIYOGE?!"
    punchSize={82}
  >
      {/* Proof Card: Math Equation Hook */}
      <div
        style={{
          position: "absolute",
          bottom: 180,
          left: 80,
          right: 80,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "rgba(5, 7, 14, 0.94)",
          padding: "20px 30px",
          borderRadius: 24,
          border: "2px solid rgba(255, 215, 0, 0.8)",
          boxShadow: "0 20px 45px rgba(0,0,0,0.85)",
          zIndex: 20,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              fontFamily: FONT_STACK,
              fontSize: 22,
              color: "#FF3B30",
              fontWeight: 900,
              textTransform: "uppercase",
            }}
          >
            ❌ 9 OR 12 ARE WRONG!
          </span>
          <span
            style={{
              fontFamily: FONT_STACK,
              fontSize: 32,
              color: "#FFFFFF",
              fontWeight: 900,
            }}
          >
            3 EMPTY BOTTLES = 1 FREE
          </span>
        </div>
        <div
          style={{
            background: "#FFD700",
            color: "#05070E",
            fontFamily: FONT_STACK,
            fontSize: 36,
            fontWeight: 900,
            padding: "10px 24px",
            borderRadius: 16,
          }}
        >
          14 DRINKS!
        </div>
      </div>
  </StoryThumbnail>
);

export const Story4ThumbnailLandscape: React.FC = () => (
  <StoryThumbnailLandscape
    image="canteen/scene_canteen_riddle.jpg"
    imagePosition="center 30%"
    badge="🧠 VIRAL MATH RIDDLE"
    setup="₹90 MEIN KITNI"
    setupSize={52}
    punch="COLD DRINKS PIYOGE?!"
    punchSize={60}
  />
);
