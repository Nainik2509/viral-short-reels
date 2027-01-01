import React from "react";
import { ProofCard, StoryThumbnail, StoryThumbnailLandscape } from "../../src/story/StoryThumbnail";

export const Story3Thumbnail: React.FC = () => (
  <StoryThumbnail
    image="lunchbox/scene_lunchbox_tanks.jpg"
    imagePosition="center 30%"
    badge="🇮🇳 1971 WAR • BATTLE OF LONGEWALA"
    setup="12 LUNCHBOXES STOPPED"
    setupSize={70}
    punch="50 ENEMY TANKS?!"
    punchSize={84}
  >
      <ProofCard
        image="lunchbox/kuldip_singh_chandpuri.jpg"
        imageWidth={110}
        imageHeight={120}
        border="rgba(255, 215, 0, 0.8)"
        label="MAJ. KULDIP SINGH CHANDPURI MVC"
        labelColor="#FFD700"
        value="120 MEN VS 50 TANKS"
        valueColor="#FFFFFF"
        valueSize={30}
        note="The Greatest Bluff in Military History"
      />
  </StoryThumbnail>
);

export const Story3ThumbnailLandscape: React.FC = () => (
  <StoryThumbnailLandscape
    image="lunchbox/scene_lunchbox_tanks.jpg"
    imagePosition="center 30%"
    badge="🇮🇳 1971 WAR HEROES"
    setup="12 LUNCHBOXES STOPPED"
    setupSize={52}
    punch="50 ENEMY TANKS?!"
    punchSize={60}
  />
);
