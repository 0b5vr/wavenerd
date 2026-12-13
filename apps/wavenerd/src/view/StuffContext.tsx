import { createContext } from 'react';
import { type AudioDestinationRouter, type Mixer } from '@0b5vr/wavenerd-mixer';
import { type Recorder } from '../audio/Recorder';
import { type WavenerdClock, type WavenerdDeck } from '@0b5vr/wavenerd-deck';
import { type FullscreenManager } from '../FullscreenManager';
import { type FrameEmitter } from '../FrameEmitter';
import { type StorageManager } from '../StorageManager';

export interface Stuff {
  deckA: WavenerdDeck;
  deckB: WavenerdDeck;
  clock: WavenerdClock;
  mixer: Mixer;
  recorder: Recorder;
  storageManager: StorageManager;
  router: AudioDestinationRouter;
  fullscreenManager: FullscreenManager;
  frameEmitter: FrameEmitter;
}

export const StuffContext = createContext<Stuff | null>(null);
