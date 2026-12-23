type Box = [number, number, number, number, number, number, string];
// kampung houses behind the road (z 2.7..4.5), camera stays on the road side
export const SOLIDS: Box[] = [
  [-6.1, -3.5, 0, 3.1, 2.7, 4.5, 'house 1'], [-3.0, -0.4, 0, 3.1, 2.7, 4.5, 'house 2'],
  [0.4, 3.0, 0, 3.1, 2.7, 4.5, 'house 3'], [3.5, 6.1, 0, 3.1, 2.7, 4.5, 'house 4'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS;
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
