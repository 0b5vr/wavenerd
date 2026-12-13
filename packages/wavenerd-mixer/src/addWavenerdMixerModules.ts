import { DCRemovalNode } from './DCRemovalNode';
import { FirstOrderFilterNode } from './FirstOrderFilterNode';
import { HardClipNode } from './HardClipNode';
import { LookaheadLimiterNode } from './LookaheadLimiterNode';
import { TimeDomainDataProbeNode } from './TimeDomainDataProbeNode';

/**
 * Install all the audio worklet modules the mixer uses.
 * Await this before constructing anything from this package.
 */
export async function addWavenerdMixerModules(audio: AudioContext): Promise<void> {
  await Promise.all([
    TimeDomainDataProbeNode.addModule(audio),
    DCRemovalNode.addModule(audio),
    HardClipNode.addModule(audio),
    LookaheadLimiterNode.addModule(audio),
    FirstOrderFilterNode.addModule(audio),
  ]);
}
