import React from "react";
import { ProofCard, StoryThumbnail, StoryThumbnailLandscape } from "../../src/story/StoryThumbnail";

export const Story5Thumbnail: React.FC = () => (
  <StoryThumbnail
    image="chenab/scene_chenab_bridge.jpg"
    imagePosition="center 30%"
    badge="🏔️ ENGINEERING MARVEL • 359 METERS"
    setup="EIFFEL TOWER SE BHI"
    setupSize={66}
    punch="35M UNCHA RAIL BRIDGE?!"
    punchSize={82}
  >
      <ProofCard
        image="chenab/real_chenab_bridge.jpg"
        imageWidth={140}
        imageHeight={100}
        border="rgba(255, 215, 0, 0.8)"
        label="CHENAB BRIDGE, REASI, J&K"
        labelColor="#FFD700"
        value="359 METERS HEIGHT"
        valueColor="#FFFFFF"
        valueSize={32}
        note="World's Highest Rail Arch Bridge"
      />
  </StoryThumbnail>
);

export const Story5ThumbnailLandscape: React.FC = () => (
  <StoryThumbnailLandscape
    image="chenab/scene_chenab_bridge.jpg"
    imagePosition="center 30%"
    badge="🏔️ ENGINEERING MARVEL"
    setup="EIFFEL TOWER SE BHI"
    setupSize={52}
    punch="35M UNCHA RAIL BRIDGE?!"
    punchSize={60}
  />
);
