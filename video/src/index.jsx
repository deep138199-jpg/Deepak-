import React from 'react';
import { registerRoot, Composition } from 'remotion';
import { DemoReel } from './DemoReel';
import { Reel } from './Reel';
import { REELS } from './generated';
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
  </>
);

registerRoot(Root);
