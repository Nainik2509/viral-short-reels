import React from "react";
import { ProofCard, StoryThumbnail, StoryThumbnailLandscape } from "../../src/story/StoryThumbnail";

export const Story2Thumbnail: React.FC = () => (
  <StoryThumbnail
    image="plane/scene_plane_oxygen.jpg"
    imagePosition="center 30%"
    badge="✈️ AVIATION MYSTERY • 30,000 FT"
    setup="AIRPLANES HAVE ZERO"
    setupSize={70}
    punch="OXYGEN TANKS?!"
    punchSize={84}
  >
      <ProofCard
        image="plane/passenger_oxygen_masks.jpg"
        imageWidth={130}
        imageHeight={100}
        border="rgba(255, 59, 48, 0.8)"
        label="⚠️ THE 15-MINUTE SECRET"
        labelColor="#FF3B30"
        value="CHEMICAL CANDLES"
        valueColor="#FFD700"
        valueSize={32}
        note="Burns at 500°F to make air"
      />
  </StoryThumbnail>
);

export const Story2ThumbnailLandscape: React.FC = () => (
  <StoryThumbnailLandscape
    image="plane/scene_plane_oxygen.jpg"
    imagePosition="center 30%"
    badge="✈️ AVIATION MYSTERY"
    setup="AIRPLANES HAVE ZERO"
    setupSize={54}
    punch="OXYGEN TANKS?!"
    punchSize={62}
  />
);
