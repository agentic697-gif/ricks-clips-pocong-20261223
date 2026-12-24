// Camera: one continuous take per beat, framing the pocong prop + villagers.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {pocong: [[-0.2, 0.95, 7.4], [0.95, 1.05, 0.5]]};
export const TAKES: Take[] = [
  {name: 'hook', why: 'pocong hops into the kampung road under the moon', keys: [
    K(R.hook, ['pocong', 'gramin2'], 'FS', 12, 6, 44, {push: 1.08})]},
  {name: 'surat', why: 'the glowing letter between two frightened villagers', keys: [
    K(R.surat, ['pocong', 'gramin3', 'youngwoman'], 'FS', -12, 6, 44, {push: 1.08})]},
  {name: 'darso', why: 'letter for Pak Darso, yellow flag house behind', keys: [
    K(R.darso, ['pocong', 'gramin1'], 'FS', 12, 6, 44, {push: 1.06})]},
  {name: 'lastri', why: 'letter for Bu Lastri, tahlil group at the side', keys: [
    K(R.lastri, ['pocong', 'woman', 'gramin5'], 'FS', -12, 6, 44, {push: 1.06})]},
  {name: 'takut', why: 'villagers point then fold arms, doors shut', keys: [
    K(R.takut, ['pocong', 'gramin2', 'youngman'], 'FS', 10, 7, 44, {push: 1.08})]},
  {name: 'berhenti', why: 'the hopping stops, one letter left', keys: [
    K(R.berhenti, ['pocong', 'gramin3', 'woman'], 'FS', -10, 5, 44, {push: 1.1})]},
  {name: 'amplop', why: 'the envelope opens, villagers watching from the sides', keys: [
    K(R.amplop, ['pocong', 'gramin3', 'woman'], 'FS', -10, 5, 44, {push: 1.1})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
