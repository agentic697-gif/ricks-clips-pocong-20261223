// "Pocong Keliling" staging: the pocong hops along the kampung road (z=7.4),
// villagers react at the sides. Pocong pose is consumed by set.tsx (custom prop
// in kit style); people are kit cast members.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type PocongP = {x: number; hop: number; sway: number; tilt: number; letters: number; open: number};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; pocong: PocongP};
const hopAt = (lf: number, amp = 0.32, period = 26) => Math.abs(Math.sin((lf / period) * Math.PI)) * amp;
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = s.t, P: PersonP[] = [];
  let poc: PocongP = {x: 0, hop: hopAt(lf), sway: Math.sin(lf / 9) * 0.06, tilt: 0, letters: 3, open: 0};
  const gaze: V3 = [poc.x, 1.1, 7.4];
  switch (s.name) {
    case 'hook':
      poc = {...poc, x: -1.0 + t * 1.0};
      P.push({who: 'gramin2', p: [1.6, 0, 7.7], ...seq(lf, [[0, 'idle', 'neutral'], [45, 'point', 'surprised']]), gaze});
      break;
    case 'surat':
      poc = {...poc, hop: hopAt(lf, 0.16, 34), letters: 1};
      P.push({who: 'gramin3', p: [-1.6, 0, 7.7], act: 'point', expr: 'surprised', gaze});
      P.push({who: 'youngwoman', p: [1.6, 0, 7.7], act: 'cross', expr: 'worried', gaze});
      break;
    case 'darso':
      poc = {...poc, x: -1.1, letters: 2};
      P.push({who: 'gramin1', p: [1.2, 0, 7.5], act: 'slump', expr: 'sad', gaze: [-1.1, 1.1, 7.4]});
      P.push({who: 'gramin4', p: [2.1, 0, 7.9], act: 'idle', expr: 'worried', gaze: [-1.1, 1.1, 7.4]});
      break;
    case 'lastri':
      poc = {...poc, x: -1.1, letters: 1};
      P.push({who: 'woman', p: [0.8, 0, 7.5], act: 'slump', expr: 'sad', gaze: [-1.1, 1.1, 7.4]});
      P.push({who: 'gramin5', p: [1.7, 0, 7.8], act: 'idle', expr: 'closed', gaze: [-1.1, 1.1, 7.4]});
      P.push({who: 'gramin6', p: [2.5, 0, 8.1], act: 'cross', expr: 'worried', gaze: [-1.1, 1.1, 7.4]});
      break;
    case 'takut':
      poc = {...poc, hop: hopAt(lf, 0.4, 22), letters: 1};
      P.push({who: 'gramin2', p: [-1.7, 0, 7.7], ...seq(lf, [[0, 'point', 'surprised'], [80, 'cross', 'worried']]), gaze});
      P.push({who: 'youngman', p: [1.7, 0, 7.7], ...seq(lf, [[0, 'point', 'worried'], [95, 'cross', 'worried']]), gaze});
      P.push({who: 'kid', p: [2.05, 0, 8.2], act: 'bounce', expr: 'worried', gaze});
      break;
    case 'berhenti':
      poc = {...poc, hop: 0, sway: Math.sin(lf / 14) * 0.03, letters: 1};
      P.push({who: 'gramin3', p: [-1.8, 0, 7.8], act: 'idle', expr: 'worried', gaze});
      P.push({who: 'woman', p: [1.8, 0, 7.8], act: 'cross', expr: 'worried', gaze});
      break;
    case 'amplop':
      poc = {...poc, hop: 0, sway: Math.sin(lf / 16) * 0.025, letters: 1,
        open: Math.max(0, Math.min(1, (t - 0.25) / 0.3)),
        tilt: Math.max(0, Math.min(1, (t - 0.62) / 0.25)) * 0.16};
      P.push({who: 'gramin3', p: [-1.8, 0, 7.8], act: 'idle', expr: 'worried', gaze});
      P.push({who: 'woman', p: [1.8, 0, 7.8], act: 'cross', expr: 'worried', gaze});
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [s.name], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0, pocong: poc};
}
