import type React from "react";
import { RIG_LINEUP_FRAMES, RigLineup } from "./_rig-test/RigLineup";
import { RIG_WALK_TEST_FRAMES, RigWalkTest } from "./_rig-test/RigWalkTest";
import { ONODA_TOTAL_FRAMES, Story as HirooOnoda } from "./hiroo-onoda/Story";
import { HirooOnodaThumbnail, HirooOnodaThumbnailLandscape } from "./hiroo-onoda/Thumbnail";
import { MENS_DAY_LONG_TOTAL_FRAMES, Story as MensDayLong } from "./mens-day-long/Story";
import { MensDayLongThumbnail } from "./mens-day-long/Thumbnail";
import { STORY1_TOTAL_FRAMES, Story as Pepsi } from "./story1-pepsi/Story";
import { Story1Thumbnail, Story1ThumbnailLandscape } from "./story1-pepsi/Thumbnail";
import { STORY2_TOTAL_FRAMES, Story as Oxygen } from "./story2-oxygen/Story";
import { Story2Thumbnail, Story2ThumbnailLandscape } from "./story2-oxygen/Thumbnail";
import { STORY3_TOTAL_FRAMES, Story as Longewala } from "./story3-longewala/Story";
import { Story3Thumbnail, Story3ThumbnailLandscape } from "./story3-longewala/Thumbnail";
import { STORY4_TOTAL_FRAMES, Story as Canteen } from "./story4-canteen/Story";
import { Story4Thumbnail, Story4ThumbnailLandscape } from "./story4-canteen/Thumbnail";
import { STORY5_TOTAL_FRAMES, Story as Chenab } from "./story5-chenab/Story";
import { Story5Thumbnail, Story5ThumbnailLandscape } from "./story5-chenab/Thumbnail";

interface StoryDef {
  /** Composition id used by `remotion render` / `remotion still`. */
  id: string;
  component: React.FC<any>;
  durationInFrames: number;
  width?: number;
  height?: number;
}

const video = (id: string, component: React.FC<any>, durationInFrames: number): StoryDef => ({
  id,
  component,
  durationInFrames,
});

/** 9:16 cover, plus a 16:9 one when the story has it. */
const covers = (prefix: string, portrait: React.FC, landscape?: React.FC): StoryDef[] => [
  { id: `${prefix}Thumbnail`, component: portrait, durationInFrames: 1 },
  ...(landscape
    ? [{ id: `${prefix}ThumbnailLandscape`, component: landscape, durationInFrames: 1, width: 1280, height: 720 }]
    : []),
];

/** Every composition in the studio. */
export const STORIES: StoryDef[] = [
  video("RigWalkTest", RigWalkTest, RIG_WALK_TEST_FRAMES),
  video("RigLineup", RigLineup, RIG_LINEUP_FRAMES),
  video("HirooOnodaStory", HirooOnoda, ONODA_TOTAL_FRAMES),
  ...covers("HirooOnoda", HirooOnodaThumbnail, HirooOnodaThumbnailLandscape),
  video("MensDayLongStory", MensDayLong, MENS_DAY_LONG_TOTAL_FRAMES),
  ...covers("MensDayLong", MensDayLongThumbnail),
  video("Story1Pepsi", Pepsi, STORY1_TOTAL_FRAMES),
  ...covers("Story1", Story1Thumbnail, Story1ThumbnailLandscape),
  video("Story2Oxygen", Oxygen, STORY2_TOTAL_FRAMES),
  ...covers("Story2", Story2Thumbnail, Story2ThumbnailLandscape),
  video("Story3Longewala", Longewala, STORY3_TOTAL_FRAMES),
  ...covers("Story3", Story3Thumbnail, Story3ThumbnailLandscape),
  video("Story4Canteen", Canteen, STORY4_TOTAL_FRAMES),
  ...covers("Story4", Story4Thumbnail, Story4ThumbnailLandscape),
  video("Story5Chenab", Chenab, STORY5_TOTAL_FRAMES),
  ...covers("Story5", Story5Thumbnail, Story5ThumbnailLandscape),
];
