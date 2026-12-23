// Kampung night set + pocong prop, built in the kit style (flat toon colours,
// dark ink outlines from the engine post chain). Houses behind the road (z<4.5),
// pocong + villagers on the road (z=7.4). Shot variants via st.extra[0].
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'pocong/voice.wav', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const M: React.FC<{c: string; e?: string; ei?: number}> = ({c, e, ei}) => (
  <meshStandardMaterial color={c} roughness={0.95} metalness={0} emissive={e ?? '#000000'} emissiveIntensity={ei ?? 0} />
);
const Box: React.FC<{p: [number, number, number]; s: [number, number, number]; c: string; ry?: number; rz?: number; e?: string; ei?: number}> =
  ({p, s, c, ry, rz, e, ei}) => (
    <mesh position={p} rotation={[0, ry ?? 0, rz ?? 0]} castShadow receiveShadow>
      <boxGeometry args={s} /><M c={c} e={e} ei={ei} />
    </mesh>
  );

const HOUSES = [
  {x: -4.8, c: '#3f6b6e', roof: '#5a3b2e'},
  {x: -1.7, c: '#8a6d3b', roof: '#4a3226'},
  {x: 1.7, c: '#7a4a42', roof: '#54382c'},
  {x: 4.8, c: '#9c8f74', roof: '#5a3b2e'},
];
const House: React.FC<{x: number; c: string; roof: string; lit: boolean}> = ({x, c, roof, lit}) => (
  <group position={[x, 0, 3.6]}>
    <Box p={[0, 1.1, 0]} s={[2.6, 2.2, 1.8]} c={c} />
    <mesh position={[0, 2.65, 0]} rotation={[0, Math.PI / 4, 0]} scale={[1, 1, 0.72]} castShadow>
      <coneGeometry args={[2.05, 1.0, 4]} /><M c={roof} />
    </mesh>
    <Box p={[-0.65, 1.35, 0.92]} s={[0.55, 0.7, 0.04]} c={lit ? '#ffca7a' : '#1c2438'} e={lit ? '#ffb35e' : undefined} ei={lit ? 1.6 : 0} />
    <Box p={[0.65, 1.35, 0.92]} s={[0.55, 0.7, 0.04]} c={lit ? '#ffd9a0' : '#1c2438'} e={lit ? '#ffb35e' : undefined} ei={lit ? 1.3 : 0} />
    <Box p={[0, 0.75, 0.92]} s={[0.62, 1.5, 0.05]} c="#3a2a20" />
    <Box p={[0, 0.06, 1.15]} s={[1.1, 0.12, 0.5]} c="#6b6257" />
  </group>
);
const Tree: React.FC<{x: number; z: number; s?: number}> = ({x, z, s = 1}) => (
  <group position={[x, 0, z]} scale={s}>
    <mesh position={[0, 0.9, 0]} castShadow><cylinderGeometry args={[0.09, 0.14, 1.8, 7]} /><M c="#4a3527" /></mesh>
    <mesh position={[0, 2.3, 0]} castShadow><sphereGeometry args={[0.85, 10, 8]} /><M c="#274d33" /></mesh>
    <mesh position={[-0.55, 1.9, 0.15]} castShadow><sphereGeometry args={[0.55, 10, 8]} /><M c="#2f5c3d" /></mesh>
    <mesh position={[0.55, 2.0, -0.1]} castShadow><sphereGeometry args={[0.6, 10, 8]} /><M c="#22452c" /></mesh>
  </group>
);
const STARS: [number, number, number][] = Array.from({length: 70}, (_, i) => {
  const a = Math.sin(i * 127.1) * 43758.5, b = Math.sin(i * 311.7) * 12543.2;
  return [((a - Math.floor(a)) - 0.5) * 34, 4.5 + (b - Math.floor(b)) * 7, -9 - (i % 5)];
});

export const SetBefore: React.FC<P> = ({st}) => {
  const shot = st.extra[0];
  const lit = (i: number) => shot === 'takut' ? false
    : shot === 'darso' ? i !== 2
    : shot === 'amplop' ? i === 0
    : true;
  return (<>
    {/* ground + road */}
    <mesh position={[0, -0.02, 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[70, 46]} /><M c="#2c4234" />
    </mesh>
    <mesh position={[0, 0.005, 7.4]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[70, 2.7]} /><M c="#45454f" />
    </mesh>
    {[-6, -4, -2, 0, 2, 4, 6].map((x) => (
      <mesh key={x} position={[x, 0.012, 7.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.9, 0.09]} /><M c="#cfd2d8" />
      </mesh>
    ))}
    {/* moon + stars */}
    <mesh position={[-4.6, 6.8, -8]}><circleGeometry args={[0.85, 24]} /><M c="#f4ead0" e="#e8dcb8" ei={1.1} /></mesh>
    {STARS.map((p, i) => (
      <mesh key={i} position={p}><sphereGeometry args={[0.035, 6, 5]} /><M c="#dfe6ff" e="#cdd8ff" ei={1.4} /></mesh>
    ))}
    {HOUSES.map((h, i) => <House key={i} {...h} lit={lit(i)} />)}
    <Tree x={-3.3} z={5.2} /><Tree x={3.4} z={5.1} s={1.15} /><Tree x={-6.6} z={5.6} s={0.9} /><Tree x={6.7} z={5.5} />
    {/* fence along the yards */}
    {Array.from({length: 17}, (_, i) => -6.4 + i * 0.8).map((x) => (
      <Box key={x} p={[x, 0.32, 5.65]} s={[0.07, 0.64, 0.07]} c="#5d4a36" />
    ))}
    <Box p={[0, 0.48, 5.65]} s={[13.2, 0.06, 0.05]} c="#6b563f" />
    {/* street lamp */}
    <mesh position={[2.35, 1.45, 6.1]} castShadow><cylinderGeometry args={[0.045, 0.06, 2.9, 8]} /><M c="#2e3238" /></mesh>
    <mesh position={[2.35, 3.0, 6.1]}><sphereGeometry args={[0.17, 12, 10]} /><M c="#ffd9a0" e="#ffb35e" ei={2.2} /></mesh>
    <pointLight position={[2.35, 3.0, 6.3]} intensity={14} distance={10} decay={1.6} color="#ffb35e" />
    <pointLight position={[-2.6, 2.6, 8.6]} intensity={5} distance={9} decay={1.6} color="#8fa8ff" />
    {/* yellow mourning flag at Pak Darso's house */}
    {shot === 'darso' && (<group position={[2.9, 0, 6.3]}>
      <mesh position={[0, 1.0, 0]}><cylinderGeometry args={[0.03, 0.03, 2.0, 7]} /><M c="#8a7a5f" /></mesh>
      <Box p={[0.34, 1.72, 0]} s={[0.68, 0.44, 0.03]} c="#f2c230" e="#c79a12" ei={0.35} />
    </group>)}
    {/* gravestones for the final reveal */}
    {shot === 'amplop' && (<>
      {[-2.6, -1.5, 1.6, 2.7].map((x, i) => (
        <group key={i} position={[x, 0, 5.9 + (i % 2) * 0.35]}>
          <Box p={[0, 0.42, 0]} s={[0.5, 0.84, 0.14]} c="#8d929c" />
          <mesh position={[0, 0.84, 0]} rotation={[0, 0, 0]}><cylinderGeometry args={[0.25, 0.25, 0.14, 12, 1, false, 0, Math.PI]} /><M c="#8d929c" /></mesh>
          <mesh position={[0, 0.02, 0.45]} scale={[1, 0.32, 1.5]}><sphereGeometry args={[0.42, 10, 8]} /><M c="#3a5a40" /></mesh>
        </group>
      ))}
    </>)}
  </>);
};

/** the pocong: white shroud, tied head knot, dark eyes, letters in front */
const Pocong: React.FC<{st: Stage}> = ({st}) => {
  const p = st.pocong, shot = st.extra[0];
  return (
    <group position={[p.x, p.hop, 7.4]} rotation={[0, p.sway, p.tilt]}>
      <mesh position={[0, 0.68, 0]} castShadow><cylinderGeometry args={[0.27, 0.37, 1.36, 14]} /><M c="#f0ead9" /></mesh>
      <mesh position={[0, 1.52, 0]} castShadow><sphereGeometry args={[0.31, 16, 13]} /><M c="#f4efe0" /></mesh>
      {/* head knot + neck tie */}
      <mesh position={[0, 1.86, 0]} rotation={[0, 0, 0.35]} castShadow><coneGeometry args={[0.13, 0.34, 9]} /><M c="#e6ddc8" /></mesh>
      <mesh position={[0, 1.27, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.24, 0.045, 8, 18]} /><M c="#d8cdb2" /></mesh>
      <mesh position={[0, 0.88, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.315, 0.04, 8, 18]} /><M c="#d8cdb2" /></mesh>
      <mesh position={[0, 0.42, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.355, 0.04, 8, 18]} /><M c="#d8cdb2" /></mesh>
      {/* face */}
      <mesh position={[-0.11, 1.58, 0.27]}><sphereGeometry args={[0.045, 10, 8]} /><M c="#14100e" /></mesh>
      <mesh position={[0.11, 1.58, 0.27]}><sphereGeometry args={[0.045, 10, 8]} /><M c="#14100e" /></mesh>
      <mesh position={[0, 1.4, 0.29]} scale={[1, 1.5, 0.5]}><sphereGeometry args={[0.05, 10, 8]} /><M c="#241a16" /></mesh>
      {/* letters */}
      {p.letters > 1
        ? Array.from({length: p.letters}, (_, i) => (
            <Box key={i} p={[0.4, 0.92 + i * 0.055, 0.3]} s={[0.44, 0.05, 0.3]} c="#f7f3e6" ry={0.25 + i * 0.14} />
          ))
        : (<group position={[0, 1.02, 0.38]} rotation={[-0.12, 0, 0]}>
            <Box p={[0, 0, 0]} s={[0.5, 0.34, 0.025]} c="#f8f4e8" e={shot === 'surat' ? '#ffe9b0' : undefined} ei={shot === 'surat' ? 0.55 : 0} />
            <mesh position={[0, 0.17, 0.005]} rotation={[-(p.open * 2.4), 0, 0]}>
              <boxGeometry args={[0.5, 0.17, 0.015]} />
              <meshStandardMaterial color="#efe8d4" roughness={0.95} />
            </mesh>
            <Box p={[0, -0.02, 0.02]} s={[0.13, 0.13, 0.012]} c="#a63d3d" rz={Math.PI / 4} />
          </group>)}
    </group>
  );
};
export const SetAfter: React.FC<P> = ({st}) => <Pocong st={st} />;
