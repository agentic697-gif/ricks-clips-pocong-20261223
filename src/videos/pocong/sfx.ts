// Sparse SFX under the voice (0.18-0.28), each tied to something visible.
import {type Sfx, cue, cameraSfx, WHOOSH_LEAD} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';
export const SFX: Sfx[] = [
  ...cameraSfx(),
  cue(R.hook + 0.9, 'thud', 'pocong lands a hop on the road', 0.2),
  cue(R.hook + 2.7, 'thud', 'pocong lands another hop', 0.2),
  cue(R.hook + 4.5, 'thud', 'pocong lands another hop', 0.2),
  cue(R.surat - WHOOSH_LEAD, 'whoosh_soft', 'cut to the glowing letter', 0.22),
  cue(R.surat + 1.2, 'paper', 'the letter is presented', 0.24),
  cue(R.darso + 1.0, 'paper', 'letter delivered to Pak Darso', 0.22),
  cue(R.darso + 4.2, 'chime_down', 'yellow flag at the house', 0.2),
  cue(R.lastri + 1.0, 'paper', 'letter delivered to Bu Lastri', 0.22),
  cue(R.takut + 0.8, 'thud', 'hop in front of frightened villagers', 0.22),
  cue(R.takut + 2.6, 'thud', 'another hop, doors shut', 0.2),
  cue(R.berhenti + 0.6, 'riser', 'the hopping stops, one letter left', 0.2),
  cue(R.amplop + 1.8, 'paper', 'the envelope opens', 0.26),
  cue(R.amplop + 5.4, 'chime_down', 'his own name on the letter', 0.24),
];
