import React from 'react';
import {Composition} from 'remotion';
import {Main} from './Video';
import {FPS} from './config';
import {TOTAL_F} from './timing';

export const Root: React.FC = () => (
  <Composition id="Main" component={Main} durationInFrames={TOTAL_F} fps={FPS} width={1920} height={1080} />
);
