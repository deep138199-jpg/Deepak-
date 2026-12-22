import React from 'react';
import { registerRoot, Composition } from 'remotion';
import { DemoReel } from './DemoReel';
import { Reel } from './Reel';
import { REELS } from './generated';
import { StoryReel } from './StoryReel';
import { STORIES } from './generated/story';
import { StoryReel2 } from './StoryReel2';
import { PARTS as SEASON2 } from './generated/season2';
import { AdReel } from './AdReel';
import { TipReel } from './TipReel';
import { CourseReel } from './CourseReel';
import { ADS } from './generated/ads';
import { FPS, DURATION_FRAMES } from './script';

const Root = () => (
  <>
    <Composition id="DemoReel" component={DemoReel} durationInFrames={DURATION_FRAMES} fps={FPS} width={1080} height={1920} />
    {REELS.map((reel) => (
      <Composition
        key={reel.id}
        id={reel.id}
        component={Reel}
        defaultProps={{ reel }}
        durationInFrames={Math.ceil(reel.duration * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
      />
    ))}
    {STORIES.map((story) => (
      <Composition
        key={story.id}
        id={story.id}
        component={StoryReel}
        defaultProps={{ story }}
        durationInFrames={Math.ceil(story.duration * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
      />
    ))}
    {SEASON2.map((story) => (
      <Composition
        key={story.id}
        id={story.id}
        component={StoryReel2}
        defaultProps={{ story }}
        durationInFrames={Math.ceil(story.duration * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
      />
    ))}
    {ADS.map((ad) => (
      <Composition
        key={ad.id}
        id={ad.id}
        component={ad.style === 'course' ? CourseReel : ad.style === 'dark' ? TipReel : AdReel}
        defaultProps={{ ad }}
        durationInFrames={Math.ceil(ad.duration * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
      />
    ))}
  </>
);

registerRoot(Root);
