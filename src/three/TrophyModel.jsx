import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function createBrushedMetalTexture() {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 1) {
    const shade = 115 + Math.floor(Math.sin(y * 0.7) * 14 + (Math.sin(y * 23.1) * 0.5 + 0.5) * 18);
    ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
    ctx.fillRect(0, y, 256, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  tex.needsUpdate = true;
  return tex;
}

function createPlaqueTexture() {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 512, 192);
  grad.addColorStop(0, '#CFA044');
  grad.addColorStop(0.5, '#E8C372');
  grad.addColorStop(1, '#BA882D');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 192);

  // Subtle brushed metal horizontal grain
  ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
  for (let y = 0; y < 192; y += 3) {
    ctx.fillRect(0, y, 512, 1);
  }

  // Engraved inner border
  ctx.strokeStyle = 'rgba(46, 30, 6, 0.62)';
  ctx.lineWidth = 4;
  ctx.strokeRect(18, 18, 476, 156);

  // Engraved corner rivets
  const rivets = [
    [34, 34],
    [478, 34],
    [34, 158],
    [478, 158]
  ];
  ctx.fillStyle = '#53380A';
  rivets.forEach(([rx, ry]) => {
    ctx.beginPath();
    ctx.arc(rx, ry, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Engraved serif inscription
  ctx.fillStyle = '#2B1B04';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '600 34px "Playfair Display", Georgia, serif';
  ctx.fillText('PURSUIT OF EXCELLENCE', 256, 82);

  ctx.fillStyle = 'rgba(43, 27, 4, 0.78)';
  ctx.font = '600 18px "Inter", sans-serif';
  ctx.fillText('ACADEMIC HONORS LAUREATE', 256, 126);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createStarShape(outerR = 0.14, innerR = 0.058, points = 5) {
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

function createCupGeometry(segments = 64) {
  // Hollowed chalice cup profile: outer wall -> rolled lip -> inner bowl
  const pts = [
    new THREE.Vector2(0.0, 0.14),
    new THREE.Vector2(0.08, 0.14),
    new THREE.Vector2(0.16, 0.14),
    new THREE.Vector2(0.19, 0.22),
    new THREE.Vector2(0.28, 0.36),
    new THREE.Vector2(0.45, 0.56),
    new THREE.Vector2(0.56, 0.78),
    new THREE.Vector2(0.61, 1.04),
    new THREE.Vector2(0.67, 1.28),
    new THREE.Vector2(0.75, 1.44),
    new THREE.Vector2(0.78, 1.49),
    new THREE.Vector2(0.74, 1.53),
    new THREE.Vector2(0.68, 1.48),
    new THREE.Vector2(0.61, 1.3),
    new THREE.Vector2(0.54, 1.04),
    new THREE.Vector2(0.47, 0.78),
    new THREE.Vector2(0.35, 0.55),
    new THREE.Vector2(0.18, 0.38),
    new THREE.Vector2(0.08, 0.35),
    new THREE.Vector2(0.0, 0.34)
  ];
  const curve = new THREE.SplineCurve(pts);
  const sampled = curve.getPoints(72).map((p) => new THREE.Vector2(Math.max(0, p.x), p.y));
  const geo = new THREE.LatheGeometry(sampled, segments);
  geo.computeVertexNormals();
  return geo;
}

function createStemGeometry(segments = 56) {
  const pts = [
    new THREE.Vector2(0.0, -0.82),
    new THREE.Vector2(0.28, -0.82),
    new THREE.Vector2(0.54, -0.82),
    new THREE.Vector2(0.56, -0.77),
    new THREE.Vector2(0.51, -0.72),
    new THREE.Vector2(0.44, -0.66),
    new THREE.Vector2(0.32, -0.56),
    new THREE.Vector2(0.2, -0.45),
    new THREE.Vector2(0.15, -0.34),
    new THREE.Vector2(0.24, -0.22), // central knop swell
    new THREE.Vector2(0.25, -0.14),
    new THREE.Vector2(0.16, -0.04),
    new THREE.Vector2(0.13, 0.06),
    new THREE.Vector2(0.18, 0.14),
    new THREE.Vector2(0.08, 0.14),
    new THREE.Vector2(0.0, 0.14)
  ];
  const curve = new THREE.SplineCurve(pts);
  const sampled = curve.getPoints(56).map((p) => new THREE.Vector2(Math.max(0, p.x), p.y));
  const geo = new THREE.LatheGeometry(sampled, segments);
  geo.computeVertexNormals();
  return geo;
}

function createScrollHandleGeometry(side = 1) {
  const mainCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(side * 0.17, 0.19, 0),
    new THREE.Vector3(side * 0.44, 0.13, 0),
    new THREE.Vector3(side * 0.78, 0.28, 0),
    new THREE.Vector3(side * 1.03, 0.68, 0),
    new THREE.Vector3(side * 1.06, 1.14, 0),
    new THREE.Vector3(side * 0.91, 1.45, 0),
    new THREE.Vector3(side * 0.73, 1.42, 0),
    new THREE.Vector3(side * 0.64, 1.24, 0)
  ]);

  const innerCurlCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(side * 0.28, 0.22, 0),
    new THREE.Vector3(side * 0.68, 0.34, 0),
    new THREE.Vector3(side * 0.94, 0.72, 0),
    new THREE.Vector3(side * 0.96, 1.12, 0),
    new THREE.Vector3(side * 0.82, 1.35, 0),
    new THREE.Vector3(side * 0.68, 1.28, 0)
  ]);

  return {
    main: new THREE.TubeGeometry(mainCurve, 44, 0.044, 14, false),
    rib: new THREE.TubeGeometry(innerCurlCurve, 36, 0.02, 10, false)
  };
}

function createBeveledPlinthGeometry(width, depth, height, radius = 0.06) {
  const shape = new THREE.Shape();
  const hw = width / 2;
  const hd = depth / 2;
  shape.moveTo(-hw + radius, -hd);
  shape.lineTo(hw - radius, -hd);
  shape.quadraticCurveTo(hw, -hd, hw, -hd + radius);
  shape.lineTo(hw, hd - radius);
  shape.quadraticCurveTo(hw, hd, hw - radius, hd);
  shape.lineTo(-hw + radius, hd);
  shape.quadraticCurveTo(-hw, hd, -hw, hd - radius);
  shape.lineTo(-hw, -hd + radius);
  shape.quadraticCurveTo(-hw, -hd, -hw + radius, -hd);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.024,
    bevelThickness: 0.024
  });
  geo.rotateX(Math.PI / 2);
  geo.center();
  return geo;
}

export function TrophyModel({ pointerRef, isMobile = false, reducedMotion = false }) {
  const groupRef = useRef(null);
  const currentRotRef = useRef({ x: 0.07, y: -0.18 });
  const currentPosRef = useRef({ x: 0, y: -0.06 });

  const brushedTex = useMemo(() => createBrushedMetalTexture(), []);
  const plaqueTex = useMemo(() => createPlaqueTexture(), []);

  const geometries = useMemo(() => {
    const segs = isMobile ? 40 : 64;
    const cup = createCupGeometry(segs);
    const stem = createStemGeometry(isMobile ? 36 : 56);
    const leftHandle = createScrollHandleGeometry(-1);
    const rightHandle = createScrollHandleGeometry(1);
    const lowerPlinth = createBeveledPlinthGeometry(1.44, 1.44, 0.34, 0.07);
    const goldBand = createBeveledPlinthGeometry(1.24, 1.24, 0.06, 0.05);
    const upperPlinth = createBeveledPlinthGeometry(1.16, 1.16, 0.25, 0.05);

    const starShape = createStarShape(0.135, 0.058, 5);
    const crestStar = new THREE.ExtrudeGeometry(starShape, {
      depth: 0.026,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.008,
      bevelThickness: 0.008
    });
    crestStar.center();

    return {
      cup,
      stem,
      leftHandle,
      rightHandle,
      lowerPlinth,
      goldBand,
      upperPlinth,
      crestStar
    };
  }, [isMobile]);

  const materials = useMemo(() => {
    const polishedGold = new THREE.MeshPhysicalMaterial({
      color: '#DFB052',
      metalness: 0.96,
      roughness: 0.16,
      roughnessMap: brushedTex || null,
      clearcoat: 0.35,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.45
    });

    const satinGold = new THREE.MeshPhysicalMaterial({
      color: '#C79233',
      metalness: 0.92,
      roughness: 0.28,
      roughnessMap: brushedTex || null,
      envMapIntensity: 1.25
    });

    const obsidianBase = new THREE.MeshPhysicalMaterial({
      color: '#0E172B',
      metalness: 0.14,
      roughness: 0.22,
      clearcoat: 0.65,
      clearcoatRoughness: 0.14,
      envMapIntensity: 0.95
    });

    const plaqueMat = new THREE.MeshStandardMaterial({
      map: plaqueTex || null,
      color: '#F6DFAA',
      metalness: 0.82,
      roughness: 0.28,
      envMapIntensity: 1.15
    });

    return { polishedGold, satinGold, obsidianBase, plaqueMat };
  }, [brushedTex, plaqueTex]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const pointer = pointerRef?.current || { x: 0, y: 0, active: false };

    // Base resting pose + subtle continuous dignified sway + smooth pointer response
    const idleSwayY = reducedMotion ? 0 : Math.sin(t * 0.42) * 0.13;
    const idleFloatY = reducedMotion ? 0 : Math.sin(t * 0.9) * 0.045;
    const pointerOffsetY = pointer.active && !reducedMotion ? pointer.x * 0.32 : 0;
    const pointerOffsetX = pointer.active && !reducedMotion ? -pointer.y * 0.14 : 0;

    const targetRotY = -0.18 + idleSwayY + pointerOffsetY;
    const targetRotX = 0.07 + pointerOffsetX;
    const targetPosX = pointer.active && !reducedMotion ? pointer.x * 0.08 : 0;
    const targetPosY = -0.06 + idleFloatY + (pointer.active && !reducedMotion ? pointer.y * 0.04 : 0);

    const damping = pointer.active ? 4.4 : 2.6;
    currentRotRef.current.y = THREE.MathUtils.lerp(currentRotRef.current.y, targetRotY, dt * damping);
    currentRotRef.current.x = THREE.MathUtils.lerp(currentRotRef.current.x, targetRotX, dt * damping);
    currentPosRef.current.x = THREE.MathUtils.lerp(currentPosRef.current.x, targetPosX, dt * damping);
    currentPosRef.current.y = THREE.MathUtils.lerp(currentPosRef.current.y, targetPosY, dt * damping);

    if (groupRef.current) {
      groupRef.current.rotation.y = currentRotRef.current.y;
      groupRef.current.rotation.x = currentRotRef.current.x;
      groupRef.current.position.x = currentPosRef.current.x;
      groupRef.current.position.y = currentPosRef.current.y;
    }
  });

  // Laurel leaf relief positions curving gently around the central crest star
  const laurelLeaves = useMemo(() => {
    const items = [];
    for (let i = 0; i < 4; i += 1) {
      const a = 0.32 + i * 0.28;
      items.push({ side: -1, x: -Math.sin(a) * 0.24, y: -Math.cos(a) * 0.18 + 0.04, rot: a * 0.72 });
      items.push({ side: 1, x: Math.sin(a) * 0.24, y: -Math.cos(a) * 0.18 + 0.04, rot: -a * 0.72 });
    }
    return items;
  }, []);

  return (
    <group ref={groupRef} position={[0, -0.06, 0]} rotation={[0.07, -0.18, 0]}>
      {/* Main Polished Gold Chalice Bowl */}
      <mesh
        geometry={geometries.cup}
        material={materials.polishedGold}
        castShadow={!isMobile}
        receiveShadow={!isMobile}
      />

      {/* Precision Turned Gold Collar Fillets */}
      <mesh position={[0, 1.38, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.satinGold}>
        <torusGeometry args={[0.7, 0.022, 14, 56]} />
      </mesh>
      <mesh position={[0, 0.36, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.satinGold}>
        <torusGeometry args={[0.285, 0.02, 12, 48]} />
      </mesh>
      <mesh position={[0, 0.145, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.polishedGold}>
        <torusGeometry args={[0.175, 0.026, 12, 48]} />
      </mesh>

      {/* Turned Stem & Knop */}
      <mesh
        geometry={geometries.stem}
        material={materials.polishedGold}
        castShadow={!isMobile}
        receiveShadow={!isMobile}
      />
      <mesh position={[0, -0.18, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.satinGold}>
        <torusGeometry args={[0.255, 0.018, 12, 48]} />
      </mesh>

      {/* Sculpted Neoclassical Handles & Mounting Collars */}
      {[
        { geo: geometries.leftHandle, sign: -1 },
        { geo: geometries.rightHandle, sign: 1 }
      ].map(({ geo, sign }) => (
        <group key={sign}>
          <mesh geometry={geo.main} material={materials.polishedGold} castShadow={!isMobile} />
          <mesh geometry={geo.rib} material={materials.satinGold} />
          {/* Upper shoulder mount boss */}
          <mesh
            position={[sign * 0.65, 1.24, 0]}
            rotation={[0, 0, sign * 0.5]}
            material={materials.satinGold}
          >
            <cylinderGeometry args={[0.055, 0.072, 0.08, 16]} />
          </mesh>
          {/* Lower stem mount boss */}
          <mesh
            position={[sign * 0.19, 0.19, 0]}
            rotation={[0, 0, sign * 1.4]}
            material={materials.satinGold}
          >
            <cylinderGeometry args={[0.048, 0.062, 0.08, 16]} />
          </mesh>
        </group>
      ))}

      {/* Front Academic Crest Medallion on Chalice */}
      <group position={[0, 0.88, 0.56]} rotation={[-0.14, 0, 0]}>
        <mesh position={[0, 0, -0.025]} rotation={[Math.PI / 2, 0, 0]} material={materials.satinGold}>
          <cylinderGeometry args={[0.215, 0.23, 0.07, 36]} />
        </mesh>
        <mesh position={[0, 0, 0.012]} material={materials.polishedGold}>
          <torusGeometry args={[0.21, 0.016, 12, 40]} />
        </mesh>
        <mesh geometry={geometries.crestStar} material={materials.polishedGold} position={[0, 0.012, 0.026]} />
        {laurelLeaves.map((leaf, i) => (
          <mesh
            key={i}
            position={[leaf.x * 0.72, leaf.y * 0.82, 0.018]}
            rotation={[0, 0, leaf.rot]}
            scale={[0.7, 1.3, 0.6]}
            material={materials.polishedGold}
          >
            <sphereGeometry args={[0.02, 10, 10]} />
          </mesh>
        ))}
      </group>

      {/* Multi-Tiered Obsidian Marble Plinth Base */}
      <group position={[0, -0.82, 0]}>
        <mesh
          position={[0, -0.15, 0]}
          geometry={geometries.upperPlinth}
          material={materials.obsidianBase}
          castShadow={!isMobile}
          receiveShadow={!isMobile}
        />
        <mesh position={[0, -0.31, 0]} geometry={geometries.goldBand} material={materials.satinGold} />
        <mesh
          position={[0, -0.52, 0]}
          geometry={geometries.lowerPlinth}
          material={materials.obsidianBase}
          castShadow={!isMobile}
          receiveShadow={!isMobile}
        />

        {/* Engraved Honor Plaque mounted on front plinth face */}
        <mesh position={[0, -0.52, 0.746]} material={materials.plaqueMat}>
          <boxGeometry args={[0.96, 0.25, 0.02]} />
        </mesh>
      </group>
    </group>
  );
}

export default TrophyModel;
