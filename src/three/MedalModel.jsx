import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function createMedalFaceTexture(variant = 'gold') {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);

  // Concentric minted lathe grooves
  for (let r = 16; r < 124; r += 4) {
    const tone = r % 8 === 0 ? '#969696' : '#6D6D6D';
    ctx.strokeStyle = tone;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(128, 128, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Engraved radial honor ticks near outer rim
  ctx.strokeStyle = variant === 'gold' ? '#B4B4B4' : '#A6A6A6';
  ctx.lineWidth = 2;
  for (let i = 0; i < 48; i += 1) {
    const a = (i / 48) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(128 + Math.cos(a) * 102, 128 + Math.sin(a) * 102);
    ctx.lineTo(128 + Math.cos(a) * 116, 128 + Math.sin(a) * 116);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createMilledEdgeTexture() {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 32;
  const ctx = canvas.getContext('2d');

  for (let x = 0; x < 256; x += 4) {
    ctx.fillStyle = x % 8 === 0 ? '#D4D4D4' : '#3C3C3C';
    ctx.fillRect(x, 0, 2, 32);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.repeat.set(6, 1);
  tex.needsUpdate = true;
  return tex;
}

function createRibbonTexture(baseColor = '#162952', stripeColor = '#DFB052') {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 128, 256);

  // Subtle metallic woven edge stripes
  ctx.fillStyle = stripeColor;
  ctx.fillRect(10, 0, 8, 256);
  ctx.fillRect(110, 0, 8, 256);

  // Center fine gold pinstripe
  ctx.fillStyle = 'rgba(235, 198, 120, 0.48)';
  ctx.fillRect(62, 0, 4, 256);

  // Woven grosgrain horizontal threads
  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  for (let y = 0; y < 256; y += 3) {
    ctx.fillRect(0, y, 128, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createStarShape(outerR = 0.21, innerR = 0.09, points = 5) {
  const shape = new THREE.Shape();
  for (let i = 0; i < points * 2; i += 1) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / points - Math.PI / 2;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}

function createCrestShape() {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.2);
  shape.quadraticCurveTo(0.16, -0.12, 0.16, 0.08);
  shape.lineTo(0.16, 0.16);
  shape.lineTo(0, 0.19);
  shape.lineTo(-0.16, 0.16);
  shape.lineTo(-0.16, 0.08);
  shape.quadraticCurveTo(-0.16, -0.12, 0, -0.2);
  shape.closePath();
  return shape;
}

export function MedalModel({
  variant = 'gold',
  emblem = 'star',
  position = [0, 0, 0],
  baseRotation = [0, 0, 0],
  scale = 1,
  floatPhase = 0,
  floatAmp = 0.04,
  parallax = { x: 0.2, y: 0.14 },
  ribbonColor = '#162952',
  pointerRef,
  reducedMotion = false
}) {
  const groupRef = useRef(null);
  const currentPosRef = useRef({ x: position[0], y: position[1], z: position[2] });
  const currentRotRef = useRef({ x: baseRotation[0], y: baseRotation[1], z: baseRotation[2] });

  const faceBumpTex = useMemo(() => createMedalFaceTexture(variant), [variant]);
  const edgeBumpTex = useMemo(() => createMilledEdgeTexture(), []);
  const ribbonTex = useMemo(
    () => createRibbonTexture(ribbonColor, variant === 'gold' ? '#DFB052' : '#D5DCE6'),
    [ribbonColor, variant]
  );

  const emblemGeometry = useMemo(() => {
    const shape = emblem === 'crest' ? createCrestShape() : createStarShape(0.2, 0.088, 5);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.022,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.009,
      bevelThickness: 0.009
    });
    geo.center();
    return geo;
  }, [emblem]);

  const materials = useMemo(() => {
    const isGold = variant === 'gold';
    const baseHex = isGold ? '#DCB054' : '#D4DCE7';
    const satinHex = isGold ? '#BE8B2D' : '#AEB9C8';

    const rimMetal = new THREE.MeshPhysicalMaterial({
      color: baseHex,
      metalness: 0.96,
      roughness: 0.18,
      bumpMap: edgeBumpTex || null,
      bumpScale: 0.015,
      clearcoat: 0.3,
      clearcoatRoughness: 0.14,
      envMapIntensity: 1.4
    });

    const faceMetal = new THREE.MeshPhysicalMaterial({
      color: satinHex,
      metalness: 0.92,
      roughness: 0.28,
      bumpMap: faceBumpTex || null,
      bumpScale: 0.008,
      envMapIntensity: 1.25
    });

    const emblemMetal = new THREE.MeshPhysicalMaterial({
      color: baseHex,
      metalness: 0.97,
      roughness: 0.14,
      clearcoat: 0.4,
      clearcoatRoughness: 0.1,
      envMapIntensity: 1.5
    });

    const ribbonMat = new THREE.MeshStandardMaterial({
      map: ribbonTex || null,
      roughness: 0.78,
      metalness: 0.08
    });

    return { rimMetal, faceMetal, emblemMetal, ribbonMat };
  }, [variant, edgeBumpTex, faceBumpTex, ribbonTex]);

  const laurelBeads = useMemo(() => {
    const list = [];
    for (let i = 0; i < 6; i += 1) {
      const a = 0.35 + i * 0.32;
      list.push({ x: -Math.sin(a) * 0.27, y: -Math.cos(a) * 0.27 + 0.02, rot: a });
      list.push({ x: Math.sin(a) * 0.27, y: -Math.cos(a) * 0.27 + 0.02, rot: -a });
    }
    return list;
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const pointer = pointerRef?.current || { x: 0, y: 0, active: false };

    const floatY = reducedMotion ? 0 : Math.sin(t * 0.85 + floatPhase) * floatAmp;
    const gentleYaw = reducedMotion ? 0 : Math.sin(t * 0.55 + floatPhase) * 0.08;

    const px = pointer.active && !reducedMotion ? pointer.x * parallax.x : 0;
    const py = pointer.active && !reducedMotion ? pointer.y * parallax.y : 0;

    const targetX = position[0] + px;
    const targetY = position[1] + floatY + py * 0.65;
    const targetRotY = baseRotation[1] + gentleYaw + (pointer.active && !reducedMotion ? pointer.x * 0.24 : 0);
    const targetRotX = baseRotation[0] + (pointer.active && !reducedMotion ? -pointer.y * 0.16 : 0);

    const damping = pointer.active ? 3.8 : 2.4;
    currentPosRef.current.x = THREE.MathUtils.lerp(currentPosRef.current.x, targetX, dt * damping);
    currentPosRef.current.y = THREE.MathUtils.lerp(currentPosRef.current.y, targetY, dt * damping);
    currentRotRef.current.y = THREE.MathUtils.lerp(currentRotRef.current.y, targetRotY, dt * damping);
    currentRotRef.current.x = THREE.MathUtils.lerp(currentRotRef.current.x, targetRotX, dt * damping);

    if (groupRef.current) {
      groupRef.current.position.set(currentPosRef.current.x, currentPosRef.current.y, position[2]);
      groupRef.current.rotation.set(currentRotRef.current.x, currentRotRef.current.y, baseRotation[2]);
    }
  });

  return (
    <group ref={groupRef} position={position} rotation={baseRotation} scale={scale}>
      {/* Milled Coin Disc */}
      <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.rimMetal} castShadow>
        <cylinderGeometry args={[0.46, 0.46, 0.056, 48]} />
      </mesh>

      {/* Recessed Inner Face Disc (Front & Back) */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.faceMetal}>
        <cylinderGeometry args={[0.38, 0.38, 0.059, 44]} />
      </mesh>

      {/* Raised Outer Chamfered Bezel Rings */}
      <mesh position={[0, 0, 0.025]} material={materials.emblemMetal}>
        <torusGeometry args={[0.435, 0.026, 14, 48]} />
      </mesh>
      <mesh position={[0, 0, -0.025]} material={materials.emblemMetal}>
        <torusGeometry args={[0.435, 0.026, 14, 48]} />
      </mesh>

      {/* Inner Precision Fillet */}
      <mesh position={[0, 0, 0.031]} material={materials.emblemMetal}>
        <torusGeometry args={[0.345, 0.01, 10, 44]} />
      </mesh>

      {/* Raised Engraved Achievement Emblem */}
      <mesh geometry={emblemGeometry} material={materials.emblemMetal} position={[0, 0.008, 0.034]} />

      {/* Laurel Wreath Relief Detail for 'laurel' or 'crest' medals */}
      {emblem !== 'star' &&
        laurelBeads.map((leaf, idx) => (
          <mesh
            key={idx}
            position={[leaf.x, leaf.y, 0.033]}
            rotation={[0, 0, leaf.rot]}
            scale={[0.7, 1.35, 0.65]}
            material={materials.emblemMetal}
          >
            <sphereGeometry args={[0.026, 8, 8]} />
          </mesh>
        ))}

      {/* Suspension Bail Ring & Bar Clasp */}
      <mesh position={[0, 0.48, 0]} material={materials.emblemMetal}>
        <torusGeometry args={[0.064, 0.014, 12, 24]} />
      </mesh>
      <mesh position={[0, 0.56, 0]} material={materials.emblemMetal}>
        <boxGeometry args={[0.25, 0.056, 0.044]} />
      </mesh>

      {/* Draped Woven Academic Ribbon Straps */}
      <group position={[0, 0.58, 0]}>
        <mesh position={[-0.085, 0.36, -0.012]} rotation={[0.04, 0, 0.2]} material={materials.ribbonMat}>
          <boxGeometry args={[0.175, 0.78, 0.016]} />
        </mesh>
        <mesh position={[0.085, 0.36, 0.01]} rotation={[-0.03, 0, -0.2]} material={materials.ribbonMat}>
          <boxGeometry args={[0.175, 0.78, 0.016]} />
        </mesh>
      </group>
    </group>
  );
}

export default MedalModel;
