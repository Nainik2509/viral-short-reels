import React from "react";
import { ProofCard, StoryThumbnail, StoryThumbnailLandscape } from "../../src/story/StoryThumbnail";

export const Story1Thumbnail: React.FC = () => (
  <StoryThumbnail
    image="pepsi/scene_pepsi_navy.jpg"
    imagePosition="center 35%"
    badge="🔥 COLD WAR SECRET • 1989"
    setup="PEPSI BOUGHT A"
    setupSize={72}
    punch="SOVIET NAVY FLEET?!"
    punchSize={84}
  >
      <ProofCard
        image="pepsi/soviet_submarine.jpg"
        imageWidth={140}
        imageHeight={100}
        border="rgba(255, 215, 0, 0.7)"
        label="OFFICIAL 1989 PACT"
        labelColor="#FFD700"
        value="17 SUBMARINES"
        valueColor="#FFFFFF"
        valueSize={32}
        note="6th Largest Fleet on Earth"
      />
  </StoryThumbnail>
);

export const Story1ThumbnailLandscape: React.FC = () => (
  <StoryThumbnailLandscape
    image="pepsi/scene_pepsi_navy.jpg"
    imagePosition="center 30%"
    badge="🔥 1989 DECLASSIFIED"
    setup="PEPSI BOUGHT A"
    setupSize={54}
    punch="SOVIET NAVY FLEET?!"
    punchSize={62}
  />
);
