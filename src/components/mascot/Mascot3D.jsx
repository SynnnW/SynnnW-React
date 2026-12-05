// Scene 3D maskot "Pico" (React Three Fiber) — dihaluskan dengan second-order spring physics,
// squash & stretch, secondary motion tunas, pupil gaze tracking, kedip natural, dan idle micro-emote.
// Jika /public/mascot/mascot.glb valid, model itu dipakai (klip animasi dipetakan dari nama mood).
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { AnimationMixer, Box3, LoopOnce, LoopRepeat, MathUtils, Vector3 } from 'three';
import { loadMascotModel } from '../../lib/mascotModel';
import { normalizeMood } from './moods';

const INK = '#17160F';
const LIME = '#D7FF3A';
const damp = MathUtils.damp;

/* Second-order spring integrator untuk gerak kartun 3D yang elastis & mulus (tanpa patah-patah). */
function stepSpring(state, target, stiffness, damping, dt) {
  const force = -stiffness * (state.v - target);
  const dampForce = -damping * state.vel;
  state.vel += (force + dampForce) * dt;
  state.v += state.vel * dt;
  return state.v;
}

/* Target pose per mood (radian / unit scene). */
const POSE = {
  idle:      { armR: -0.32, armL: 0.32,  tilt: 0,     eye: 1,    brow: 0,     mouth: 'smile', lookY: 0,     cheek: 0.72 },
  wave:      { armR: -2.28, armL: 0.34,  tilt: 0.08,  eye: 1,    brow: 0.08,  mouth: 'smile', lookY: 0.04,  cheek: 0.85 },
  thinking:  { armR: -2.25, armL: 0.25,  tilt: 0.14,  eye: 0.92, brow: 0.28,  mouth: 'o',     lookY: 0.14,  cheek: 0.55 },
  happy:     { armR: -1.18, armL: 0.88,  tilt: 0.03,  eye: 0.28, brow: 0.05,  mouth: 'open',  lookY: 0.04,  cheek: 1.0 },
  proud:     { armR: -0.75, armL: 0.75,  tilt: -0.05, eye: 0.72, brow: 0.16,  mouth: 'smile', lookY: 0.06,  cheek: 0.9 },
  sad:       { armR: -0.08, armL: 0.08,  tilt: -0.12, eye: 0.82, brow: -0.36, mouth: 'frown', lookY: -0.12, cheek: 0.35 },
  sleepy:    { armR: -0.12, armL: 0.12,  tilt: -0.08, eye: 0.2,  brow: -0.15, mouth: 'o',     lookY: -0.08, cheek: 0.5 },
  angry:     { armR: -0.9,  armL: 0.9,   tilt: -0.04, eye: 0.86, brow: -0.45, mouth: 'frown', lookY: 0.02,  cheek: 1.0 },
  celebrate: { armR: -2.68, armL: 2.68,  tilt: 0,     eye: 0.26, brow: 0.1,   mouth: 'open',  lookY: 0.06,  cheek: 1.0 },
  fire:      { armR: -2.55, armL: 2.55,  tilt: 0.04,  eye: 0.32, brow: 0.12,  mouth: 'open',  lookY: 0.06,  cheek: 1.0 },
};

function Confetti({ startRef, fireMode = false }) {
  const group = useRef();
  const items = useMemo(() => Array.from({ length: 24 }, (_, i) => ({
    a: (i / 24) * Math.PI * 2 + (i % 3) * 0.28,
    v: 1.15 + (i % 5) * 0.28,
    c: fireMode
      ? ['#FF6B00', '#FFB800', '#FFE45E', '#FF3D00', '#D7FF3A'][i % 5]
      : ['#D7FF3A', '#FF8F7A', '#7CC4F2', '#F2C14E', '#FFFFFF'][i % 5],
    s: 0.048 + (i % 4) * 0.012,
  })), [fireMode]);

  useFrame(() => {
    const g = group.current;
    if (!g) return;
    const t = (performance.now() - startRef.current) / 1000;
    g.visible = t >= 0 && t < 1.85;
    if (!g.visible) return;
    const fade = 1 - Math.pow(t / 1.85, 1.6);
    g.children.forEach((m, i) => {
      const it = items[i];
      m.position.set(
        Math.cos(it.a) * it.v * t * 0.88,
        0.38 + Math.sin(it.a * 0.5 + 1) * 0.35 * t + it.v * t - 2.05 * t * t,
        Math.sin(it.a) * 0.32
      );
      m.rotation.set(t * 5.2 + i, t * 4.4, t * 3.6);
      m.scale.setScalar(Math.max(0, fade));
    });
  });

  return (
    <group ref={group} visible={false}>
      {items.map((it, i) => (
        <mesh key={i}>
          <boxGeometry args={[it.s * 1.5, it.s, it.s * 0.32]} />
          <meshBasicMaterial color={it.c} />
        </mesh>
      ))}
    </group>
  );
}

function Procedural({ mood, pointer, reduced, pokeNonce }) {
  const root = useRef();
  const body = useRef();
  const shadow = useRef();
  const armR = useRef();
  const armL = useRef();
  const footL = useRef();
  const footR = useRef();
  const eyeL = useRef();
  const eyeR = useRef();
  const pupilL = useRef();
  const pupilR = useRef();
  const sprout = useRef();
  const mSmile = useRef();
  const mFrown = useRef();
  const mOpen = useRef();
  const mO = useRef();
  const browL = useRef();
  const browR = useRef();

  // State spring & smooth damping agar transisi antar-mood tidak pernah kaku/patah
  const springs = useRef({
    armR: { v: -0.32, vel: 0 },
    armL: { v: 0.32, vel: 0 },
    tilt: { v: 0, vel: 0 },
    hop: { v: 0, vel: 0 },
    squash: { v: 0, vel: 0 },
    sprout: { v: 0, vel: 0 },
    yaw: { v: 0, vel: 0 },
    pitch: { v: 0, vel: 0 },
    spin: { v: 0, vel: 0 },
  });
  const smooth = useRef({ eye: 1, brow: 0, lookY: 0, gazeX: 0, gazeY: 0 });
  const moodStart = useRef(0);
  const blink = useRef({ next: 2.2, t: -1, double: false });
  const idleMicro = useRef({ next: 4.5, t: -1, kind: 0 });
  const prevPoke = useRef(0);
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    moodStart.current = performance.now();
    // Beri impuls spring kecil saat mood berubah biar terasa hidup & kenyal
    if (!reduced) {
      springs.current.squash.vel += 2.2;
      if (mood === 'celebrate' || mood === 'happy' || mood === 'fire') {
        springs.current.hop.vel += 4.6;
        springs.current.sprout.vel += 5.5;
      } else if (mood === 'wave') {
        springs.current.tilt.vel += 1.4;
      }
    }
    if (reduced) invalidate();
  }, [mood, reduced, invalidate]);

  useFrame((state, rawDt) => {
    // Clamp dt agar saat tab balik fokus animasi tidak loncat/patah
    const dt = Math.min(rawDt, 0.05);
    const P = POSE[mood] || POSE.idle;
    const sp = springs.current;
    const sm = smooth.current;
    const t = state.clock.elapsedTime;

    // Reaksi poke (klik/tap pada Pico) -> squish kenyal + lompatan mini + goyang tunas
    if (pokeNonce !== prevPoke.current) {
      prevPoke.current = pokeNonce;
      if (!reduced) {
        sp.hop.vel += 4.2;
        sp.squash.vel -= 3.4;
        sp.sprout.vel += 7.5;
        sp.spin.vel += 6.2;
      }
    }

    // Idle autonomous micro-emote setiap beberapa detik
    let microTilt = 0;
    let microHop = 0;
    let microSprout = 0;
    if (!reduced && mood === 'idle') {
      const im = idleMicro.current;
      if (t > im.next) {
        im.t = t;
        im.kind = (im.kind + 1) % 3;
        im.next = t + 4.2 + (im.kind * 1.1);
      }
      const mt = t - im.t;
      if (mt >= 0 && mt < 1.35) {
        const env = Math.sin((mt / 1.35) * Math.PI);
        if (im.kind === 0) microTilt = Math.sin(mt * 4.5) * 0.09 * env;
        else if (im.kind === 1) microSprout = Math.sin(mt * 13) * 0.24 * env;
        else microHop = env * 0.075;
      }
    }

    // Kedip organik (dengan double-blink sesekali)
    let eyeT = P.eye;
    if (!reduced && mood !== 'happy' && mood !== 'celebrate' && mood !== 'fire' && mood !== 'sleepy') {
      const b = blink.current;
      if (t > b.next) {
        b.t = t;
        b.double = Math.random() < 0.28;
        b.next = t + 2.8 + Math.random() * 2.4;
      }
      const bt = t - b.t;
      if (bt >= 0 && bt < 0.14) {
        eyeT = 0.06 + Math.abs((bt - 0.07) / 0.07) * 0.18;
      } else if (b.double && bt >= 0.2 && bt < 0.33) {
        eyeT = 0.06 + Math.abs((bt - 0.265) / 0.065) * 0.18;
      }
    }
    sm.eye = damp(sm.eye, eyeT, reduced ? 1000 : 28, dt);
    sm.brow = damp(sm.brow, P.brow, reduced ? 1000 : 11, dt);
    sm.lookY = damp(sm.lookY, P.lookY, reduced ? 1000 : 9, dt);

    const since = (performance.now() - moodStart.current) / 1000;

    // Target gerak ritmis per mood
    const breathe = reduced ? 0 : Math.sin(t * 2.1) * 0.022;
    const bob = reduced ? 0 : Math.sin(t * 2.1 - 0.4) * (mood === 'sleepy' ? 0.015 : 0.036);
    const wave = !reduced && mood === 'wave' ? Math.sin(t * 9.5) * 0.42 : 0;
    const cheer = !reduced && (mood === 'celebrate' || mood === 'fire')
      ? Math.sin(t * 10.5) * (since < 2.6 || mood === 'fire' ? 0.26 : 0.08)
      : 0;
    const angryShake = !reduced && mood === 'angry' ? Math.sin(t * 32) * 0.028 : 0;

    let hopTarget = microHop;
    if (!reduced && (mood === 'celebrate' || mood === 'happy' || mood === 'fire')) {
      const loopHop = mood === 'fire' || since < 1.75;
      if (loopHop) {
        const ph = Math.abs(Math.sin(t * (mood === 'fire' ? 5.2 : 4.6)));
        hopTarget = ph * (mood === 'happy' ? 0.18 : 0.27);
      }
    }

    // Spring physics untuk lengan, badan, kepala, dan tunas
    const armRVal = reduced ? P.armR : stepSpring(sp.armR, P.armR + wave + cheer, 145, 16, dt);
    const armLVal = reduced ? P.armL : stepSpring(sp.armL, P.armL - cheer + (mood === 'wave' ? Math.sin(t * 3) * 0.08 : 0), 145, 16, dt);
    const tiltVal = reduced ? P.tilt : stepSpring(sp.tilt, P.tilt + microTilt + angryShake, 110, 14, dt);
    const hopVal = reduced ? 0 : stepSpring(sp.hop, hopTarget, 150, 15, dt);
    const spinVal = reduced ? 0 : stepSpring(sp.spin, 0, 95, 13, dt);

    // Squash & stretch otomatis mengikuti kecepatan vertikal (vel > 0 = memanjang ke atas, vel < 0 = memipih)
    const squashTarget = reduced ? 0 : MathUtils.clamp(-sp.hop.vel * 0.045 + breathe * 0.65, -0.11, 0.11);
    const squashVal = reduced ? 0 : stepSpring(sp.squash, squashTarget, 180, 16, dt);

    // Secondary motion tunas (tertinggal halus dari gerak kepala & badan)
    const sproutTarget = mood === 'sad' || mood === 'sleepy'
      ? -0.48
      : Math.sin(t * 2.2 - 0.5) * 0.13 - tiltVal * 1.45 - sp.yaw.vel * 0.08 + microSprout;
    const sproutVal = reduced ? (mood === 'sad' ? -0.45 : 0) : stepSpring(sp.sprout, sproutTarget, 90, 9.5, dt);

    // Arah pandang & lirikan mata mengikuti pointer secara halus
    const yawT = (reduced ? 0 : pointer.current.x * 0.38) + (mood === 'thinking' ? 0.12 : 0);
    const pitchT = (reduced ? 0 : -pointer.current.y * 0.16) + sm.lookY;
    const yawVal = reduced ? yawT : stepSpring(sp.yaw, yawT, 72, 13, dt);
    const pitchVal = reduced ? pitchT : stepSpring(sp.pitch, pitchT, 72, 13, dt);
    sm.gazeX = damp(sm.gazeX, reduced ? 0 : MathUtils.clamp(pointer.current.x * 0.032, -0.035, 0.035), 14, dt);
    sm.gazeY = damp(sm.gazeY, reduced ? 0 : MathUtils.clamp(-pointer.current.y * 0.025, -0.025, 0.025), 14, dt);

    if (root.current) {
      root.current.rotation.y = yawVal + spinVal;
      root.current.rotation.x = pitchVal;
      root.current.rotation.z = tiltVal;
    }
    if (body.current) {
      body.current.position.y = bob + hopVal;
      body.current.scale.set(
        1 + squashVal + breathe * 0.45,
        1 - squashVal + breathe,
        1 + squashVal + breathe * 0.45
      );
    }
    // Bayangan lembut di lantai mengecil saat Pico melompat
    if (shadow.current) {
      const sScale = MathUtils.clamp(1 - hopVal * 0.85, 0.55, 1.08);
      shadow.current.scale.set(sScale, sScale, 1);
    }
    if (armR.current) armR.current.rotation.z = armRVal;
    if (armL.current) armL.current.rotation.z = armLVal;

    // Kaki ikut melangkah halus saat lompat / celebrate
    const footLift = Math.max(0, hopVal) * 0.45;
    if (footL.current) footL.current.rotation.x = footLift + (mood === 'idle' && !reduced ? Math.sin(t * 2.1) * 0.04 : 0);
    if (footR.current) footR.current.rotation.x = -footLift * 0.5 + (mood === 'idle' && !reduced ? -Math.sin(t * 2.1) * 0.04 : 0);

    [eyeL, eyeR].forEach((r) => {
      if (r.current) r.current.scale.y = Math.max(0.05, sm.eye);
    });
    if (pupilL.current) pupilL.current.position.set(0.025 + sm.gazeX, 0.04 + sm.gazeY, 0.052);
    if (pupilR.current) pupilR.current.position.set(0.025 + sm.gazeX, 0.04 + sm.gazeY, 0.052);

    if (browL.current) {
      browL.current.rotation.z = -sm.brow;
      browL.current.visible = Math.abs(sm.brow) > 0.05;
    }
    if (browR.current) {
      browR.current.rotation.z = sm.brow;
      browR.current.visible = Math.abs(sm.brow) > 0.05;
    }
    if (sprout.current) sprout.current.rotation.z = sproutVal;

    const mouths = { smile: mSmile, frown: mFrown, open: mOpen, o: mO };
    Object.entries(mouths).forEach(([name, r]) => {
      if (r.current) r.current.visible = name === P.mouth;
    });

    if (reduced) state.invalidate();
  });

  const lime = <meshStandardMaterial color={LIME} roughness={0.46} metalness={0.02} />;
  const ink = <meshStandardMaterial color={INK} roughness={0.35} />;

  return (
    <group position={[0, -0.1, 0]}>
      {/* Soft contact shadow di bawah kaki */}
      <mesh ref={shadow} position={[0, -1.16, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.72, 28]} />
        <meshBasicMaterial color={INK} transparent opacity={0.14} depthWrite={false} />
      </mesh>

      <group ref={root}>
        <group ref={body}>
          {/* badan utama */}
          <mesh scale={[1, 1.1, 0.95]}>
            <sphereGeometry args={[0.9, 44, 34]} />
            {lime}
          </mesh>
          {/* perut cerah */}
          <mesh position={[0, -0.28, 0.5]} scale={[0.62, 0.55, 0.45]}>
            <sphereGeometry args={[0.9, 28, 22]} />
            <meshStandardMaterial color="#EEFF9B" roughness={0.62} />
          </mesh>

          {/* mata + highlight pupil */}
          <group ref={eyeL} position={[-0.28, 0.14, 0.8]}>
            <mesh scale={[0.88, 1.16, 0.56]}>
              <sphereGeometry args={[0.108, 22, 18]} />
              {ink}
            </mesh>
            <mesh ref={pupilL} position={[0.025, 0.04, 0.052]}>
              <sphereGeometry args={[0.034, 12, 10]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
            <mesh position={[-0.028, -0.032, 0.05]}>
              <sphereGeometry args={[0.015, 10, 8]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>
          <group ref={eyeR} position={[0.28, 0.14, 0.8]}>
            <mesh scale={[0.88, 1.16, 0.56]}>
              <sphereGeometry args={[0.108, 22, 18]} />
              {ink}
            </mesh>
            <mesh ref={pupilR} position={[0.025, 0.04, 0.052]}>
              <sphereGeometry args={[0.034, 12, 10]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
            <mesh position={[-0.028, -0.032, 0.05]}>
              <sphereGeometry args={[0.015, 10, 8]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>

          {/* alis */}
          <mesh ref={browL} position={[-0.28, 0.4, 0.78]} visible={false}>
            <capsuleGeometry args={[0.022, 0.16, 6, 10]} />
            {ink}
          </mesh>
          <mesh ref={browR} position={[0.28, 0.4, 0.78]} visible={false}>
            <capsuleGeometry args={[0.022, 0.16, 6, 10]} />
            {ink}
          </mesh>

          {/* pipi merona */}
          <mesh position={[-0.52, -0.06, 0.68]} scale={[1.05, 0.65, 0.3]}>
            <sphereGeometry args={[0.105, 16, 12]} />
            <meshStandardMaterial color="#FF8F7A" roughness={0.72} />
          </mesh>
          <mesh position={[0.52, -0.06, 0.68]} scale={[1.05, 0.65, 0.3]}>
            <sphereGeometry args={[0.105, 16, 12]} />
            <meshStandardMaterial color="#FF8F7A" roughness={0.72} />
          </mesh>

          {/* mulut */}
          <mesh ref={mSmile} position={[0, -0.04, 0.85]} rotation={[0, 0, Math.PI]}>
            <torusGeometry args={[0.1, 0.022, 10, 24, Math.PI]} />
            {ink}
          </mesh>
          <mesh ref={mFrown} position={[0, -0.16, 0.85]} visible={false}>
            <torusGeometry args={[0.09, 0.022, 10, 24, Math.PI]} />
            {ink}
          </mesh>
          <group ref={mOpen} position={[0, -0.1, 0.84]} visible={false}>
            <mesh scale={[1.05, 0.85, 0.32]}>
              <sphereGeometry args={[0.135, 20, 16]} />
              {ink}
            </mesh>
            <mesh position={[0, -0.055, 0.032]} scale={[0.7, 0.45, 0.3]}>
              <sphereGeometry args={[0.09, 14, 10]} />
              <meshStandardMaterial color="#FF8F7A" roughness={0.6} />
            </mesh>
          </group>
          <mesh ref={mO} position={[0.04, -0.1, 0.85]} scale={[1, 1.1, 0.32]} visible={false}>
            <sphereGeometry args={[0.055, 16, 12]} />
            {ink}
          </mesh>

          {/* tunas dengan secondary-motion spring */}
          <group position={[0, 0.98, 0]}>
            <group ref={sprout}>
              <mesh position={[0, 0.14, 0]}>
                <cylinderGeometry args={[0.018, 0.028, 0.3, 10]} />
                <meshStandardMaterial color="#3E5200" roughness={0.55} />
              </mesh>
              <mesh position={[0.14, 0.3, 0]} rotation={[0, 0, -0.5]} scale={[1.05, 0.46, 0.26]}>
                <sphereGeometry args={[0.155, 16, 12]} />
                <meshStandardMaterial color="#6E9A00" roughness={0.5} />
              </mesh>
              <mesh position={[-0.12, 0.24, 0]} rotation={[0, 0, 0.55]} scale={[1.02, 0.45, 0.26]}>
                <sphereGeometry args={[0.135, 16, 12]} />
                <meshStandardMaterial color="#8DBA10" roughness={0.5} />
              </mesh>
            </group>
          </group>

          {/* stetoskop kecil */}
          <mesh position={[0, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.93, 1]}>
            <torusGeometry args={[0.76, 0.026, 10, 44]} />
            {ink}
          </mesh>
          <mesh position={[0.6, 0.19, 0.6]} rotation={[2.92, 0, 0]}>
            <cylinderGeometry args={[0.017, 0.017, 0.64, 8]} />
            {ink}
          </mesh>
          <mesh position={[0.6, -0.12, 0.7]}>
            <sphereGeometry args={[0.078, 16, 12]} />
            <meshStandardMaterial color="#D5DBE0" metalness={0.45} roughness={0.28} />
          </mesh>

          {/* lengan — pivot di bahu */}
          <group ref={armL} position={[-0.86, 0.1, 0]}>
            <mesh position={[0, -0.22, 0]}>
              <capsuleGeometry args={[0.105, 0.26, 8, 14]} />
              <meshStandardMaterial color="#C4EC24" roughness={0.48} />
            </mesh>
          </group>
          <group ref={armR} position={[0.86, 0.1, 0]}>
            <mesh position={[0, -0.22, 0]}>
              <capsuleGeometry args={[0.105, 0.26, 8, 14]} />
              <meshStandardMaterial color="#C4EC24" roughness={0.48} />
            </mesh>
          </group>

          {/* kaki */}
          <mesh ref={footL} position={[-0.36, -1.02, 0.12]} scale={[1, 0.55, 1.2]}>
            <sphereGeometry args={[0.2, 16, 12]} />
            <meshStandardMaterial color="#A8CB1A" roughness={0.55} />
          </mesh>
          <mesh ref={footR} position={[0.36, -1.02, 0.12]} scale={[1, 0.55, 1.2]}>
            <sphereGeometry args={[0.2, 16, 12]} />
            <meshStandardMaterial color="#A8CB1A" roughness={0.55} />
          </mesh>
        </group>

        {(mood === 'celebrate' || mood === 'fire') && !reduced && (
          <Confetti startRef={moodStart} fireMode={mood === 'fire'} />
        )}
      </group>
    </group>
  );
}

/* Model GLB buatan sendiri: dipakai bila file valid ada di /public/mascot/mascot.glb */
function GlbModel({ gltf, mood, pointer, reduced }) {
  const root = useRef();
  const mixer = useRef(null);
  const actions = useRef({});
  const activeRef = useRef(null);
  const invalidate = useThree((s) => s.invalidate);

  const fitted = useMemo(() => {
    const scene = gltf.scene;
    const box = new Box3().setFromObject(scene);
    const size = box.getSize(new Vector3());
    const center = box.getCenter(new Vector3());
    const s = 2.3 / Math.max(size.y, 0.0001);
    return { scene, s, offset: [-center.x * s, -center.y * s, -center.z * s] };
  }, [gltf]);

  useEffect(() => {
    const m = new AnimationMixer(fitted.scene);
    mixer.current = m;
    (gltf.animations || []).forEach((clip) => {
      actions.current[clip.name.toLowerCase()] = m.clipAction(clip);
    });
    return () => {
      m.stopAllAction();
      mixer.current = null;
      actions.current = {};
      activeRef.current = null;
    };
  }, [gltf, fitted]);

  useEffect(() => {
    const a = actions.current[mood] || actions.current.idle || Object.values(actions.current)[0];
    if (!a) return;
    const once = mood !== 'idle' && mood !== 'thinking';
    a.reset();
    a.setLoop(once ? LoopOnce : LoopRepeat, once ? 1 : Infinity);
    Object.assign(a, { clampWhenFinished: true });
    if (reduced) {
      a.play();
      Object.assign(a, { paused: true });
      mixer.current?.update(0);
      invalidate();
    } else {
      a.fadeIn(0.28).play();
    }
    const prev = activeRef.current;
    if (prev && prev !== a) prev.fadeOut(0.28);
    activeRef.current = a;
  }, [mood, reduced, gltf, invalidate]);

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    if (!reduced) mixer.current?.update(dt);
    if (root.current) {
      root.current.rotation.y = damp(root.current.rotation.y, reduced ? 0 : pointer.current.x * 0.4, 6, dt);
    }
  });

  return (
    <group ref={root}>
      <group scale={fitted.s} position={fitted.offset}><primitive object={fitted.scene} /></group>
    </group>
  );
}

function Scene({ mood, pointer, reduced, pokeNonce }) {
  const [gltf, setGltf] = useState(null);
  useEffect(() => {
    let on = true;
    loadMascotModel().then((g) => { if (on && g) setGltf(g); });
    return () => { on = false; };
  }, []);
  return gltf
    ? <GlbModel gltf={gltf} mood={mood} pointer={pointer} reduced={reduced} />
    : <Procedural mood={mood} pointer={pointer} reduced={reduced} pokeNonce={pokeNonce} />;
}

export default function Mascot3D({ mood = 'idle', active = true, reduced = false, trackPointer = true, onReady, onFail }) {
  const pointer = useRef({ x: 0, y: 0 });
  const [pokeNonce, setPokeNonce] = useState(0);
  const m = normalizeMood(mood);

  useEffect(() => {
    if (!trackPointer || reduced) return undefined;
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;
    let raf = 0;
    let nx = 0;
    let ny = 0;
    const onMove = (e) => {
      nx = (e.clientX / window.innerWidth) * 2 - 1;
      ny = (e.clientY / window.innerHeight) * 2 - 1;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          pointer.current.x = nx;
          pointer.current.y = ny;
          raf = 0;
        });
      }
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [trackPointer, reduced]);

  const handleCanvasClick = useCallback(() => {
    setPokeNonce((n) => n + 1);
  }, []);

  return (
    <Canvas
      flat
      dpr={[1, 1.75]}
      frameloop={active ? (reduced ? 'demand' : 'always') : 'never'}
      camera={{ position: [0, 0.1, 5.25], fov: 32 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'default' }}
      onClick={handleCanvasClick}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); onFail?.(); });
        onReady?.();
      }}
      style={{ background: 'transparent' }}
    >
      <hemisphereLight args={['#ffffff', '#8fa63c', 1.15]} />
      <directionalLight position={[2.6, 3.8, 4.2]} intensity={2.05} />
      <directionalLight position={[-3.2, 1.8, -2.2]} intensity={0.85} color="#d6ecff" />
      <directionalLight position={[0, -2.5, 2.2]} intensity={0.35} color="#fff7cc" />
      <Scene mood={m} pointer={pointer} reduced={reduced} pokeNonce={pokeNonce} />
    </Canvas>
  );
}
