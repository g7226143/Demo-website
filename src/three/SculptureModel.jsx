import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function createSatinRibbonTextures() {
  if (typeof document === 'undefined') return { map: null, alphaMap: null };

  // Color & luminous lavender/periwinkle gradient texture
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = 256;
  colorCanvas.height = 256;
  const cCtx = colorCanvas.getContext('2d');

  const baseGrad = cCtx.createLinearGradient(0, 0, 256, 256);
  baseGrad.addColorStop(0, '#D4DEFA');
  baseGrad.addColorStop(0.35, '#B2C1F2');
  baseGrad.addColorStop(0.68, '#C8B8F4');
  baseGrad.addColorStop(1, '#DFE6FA');
  cCtx.fillStyle = baseGrad;
  cCtx.fillRect(0, 0, 256, 256);

  // Subtle crosswise organza sheen highlight along the edges
  const edgeGrad = cCtx.createLinearGradient(0, 0, 0, 256);
  edgeGrad.addColorStop(0, 'rgba(255, 255, 255, 0.45)');
  edgeGrad.addColorStop(0.18, 'rgba(182, 175, 240, 0.08)');
  edgeGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.0)');
  edgeGrad.addColorStop(0.82, 'rgba(169, 184, 236, 0.1)');
  edgeGrad.addColorStop(1, 'rgba(255, 255, 255, 0.45)');
  cCtx.fillStyle = edgeGrad;
  cCtx.fillRect(0, 0, 256, 256);

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.needsUpdate = true;

  // Translucent alpha map: denser luminous edges, sheer glassy interior, soft tapered tips
  const alphaCanvas = document.createElement('canvas');
  alphaCanvas.width = 256;
  alphaCanvas.height = 256;
  const aCtx = alphaCanvas.getContext('2d');

  const imgData = aCtx.createImageData(256, 256);
  for (let y = 0; y < 256; y += 1) {
    const v = (y / 255) * 2 - 1; // -1..1 across ribbon width
    const edgeFactor = 0.24 + 0.62 * Math.pow(Math.abs(v), 1.65);

    for (let x = 0; x < 256; x += 1) {
      const u = x / 255; // 0..1 along ribbon length
      const tipFadeIn = Math.min(1, u / 0.12);
      const tipFadeOut = Math.min(1, (1 - u) / 0.12);
      const tipFade = Math.sin(Math.min(tipFadeIn, tipFadeOut) * (Math.PI / 2));

      const alpha = Math.round(Math.max(0, Math.min(1, edgeFactor * tipFade)) * 255);
      const idx = (y * 256 + x) * 4;
      imgData.data[idx] = alpha;
      imgData.data[idx + 1] = alpha;
      imgData.data[idx + 2] = alpha;
      imgData.data[idx + 3] = 255;
    }
  }
  aCtx.putImageData(imgData, 0, 0);

  const alphaMap = new THREE.CanvasTexture(alphaCanvas);
  alphaMap.needsUpdate = true;

  return { map, alphaMap };
}

function createPearlSphereTexture() {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#F5F7FE');
  grad.addColorStop(0.45, '#DCE6FC');
  grad.addColorStop(0.82, '#B6C7F6');
  grad.addColorStop(1, '#A6B6EE');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createSculptedRibbonGeometry({
  points,
  lengthSegs = 128,
  widthSegs = 18,
  baseWidth = 0.78,
  twistTurns = 1.18,
  initialNormal = new THREE.Vector3(0.2, 0.15, 1).normalize()
}) {
  const curve = new THREE.CatmullRomCurve3(points, false, 'centripetal', 0.5);
  const positions = [];
  const uvs = [];
  const indices = [];

  // Parallel-transport frame avoids Frenet normal flips on 3D inflection points
  const tangents = [];
  const normals = [];
  const binormals = [];

  for (let i = 0; i <= lengthSegs; i += 1) {
    const u = i / lengthSegs;
    const tangent = curve.getTangentAt(u).normalize();
    tangents.push(tangent);

    if (i === 0) {
      const proj = initialNormal.clone().addScaledVector(tangent, -initialNormal.dot(tangent));
      const n = proj.lengthSq() > 1e-5 ? proj.normalize() : new THREE.Vector3(0, 0, 1);
      normals.push(n);
      binormals.push(new THREE.Vector3().crossVectors(tangent, n).normalize());
    } else {
      const prevT = tangents[i - 1];
      const prevN = normals[i - 1].clone();
      const rotAxis = new THREE.Vector3().crossVectors(prevT, tangent);
      if (rotAxis.lengthSq() > 1e-7) {
        rotAxis.normalize();
        const angle = Math.acos(THREE.MathUtils.clamp(prevT.dot(tangent), -1, 1));
        prevN.applyAxisAngle(rotAxis, angle);
      }
      prevN.addScaledVector(tangent, -prevN.dot(tangent)).normalize();
      normals.push(prevN);
      binormals.push(new THREE.Vector3().crossVectors(tangent, prevN).normalize());
    }
  }

  for (let i = 0; i <= lengthSegs; i += 1) {
    const u = i / lengthSegs;
    const center = curve.getPointAt(u);
    const n = normals[i];
    const b = binormals[i];

    // Smooth ribbon width envelope + gentle organic fullness
    const envelope = Math.pow(Math.sin(Math.PI * u), 0.52);
    const wave = 0.78 + 0.22 * Math.sin(u * Math.PI * 2.4 + 0.35);
    const halfWidth = baseWidth * 0.5 * envelope * wave;

    // Continuous smooth twist along the ribbon
    const twist = u * Math.PI * 2 * twistTurns;
    const cosT = Math.cos(twist);
    const sinT = Math.sin(twist);

    const spanDir = new THREE.Vector3()
      .addScaledVector(b, cosT)
      .addScaledVector(n, sinT)
      .normalize();
    const archDir = new THREE.Vector3()
      .addScaledVector(n, cosT)
      .addScaledVector(b, -sinT)
      .normalize();

    for (let j = 0; j <= widthSegs; j += 1) {
      const vFrac = j / widthSegs;
      const v = vFrac * 2 - 1; // -1..1
      const camber = (1 - v * v) * 0.11 * envelope;

      const vx = center.x + spanDir.x * (v * halfWidth) + archDir.x * camber;
      const vy = center.y + spanDir.y * (v * halfWidth) + archDir.y * camber;
      const vz = center.z + spanDir.z * (v * halfWidth) + archDir.z * camber;

      positions.push(vx, vy, vz);
      uvs.push(u, vFrac);
    }
  }

  for (let i = 0; i < lengthSegs; i += 1) {
    for (let j = 0; j < widthSegs; j += 1) {
      const a = i * (widthSegs + 1) + j;
      const b = (i + 1) * (widthSegs + 1) + j;
      const c = (i + 1) * (widthSegs + 1) + (j + 1);
      const d = i * (widthSegs + 1) + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setIndex(indices);
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  return geo;
}

function createEllipticalRingGeometry(rx = 1.68, ry = 0.88, tubeRadius = 0.011, segments = 140) {
  const curve2D = new THREE.EllipseCurve(0, 0, rx, ry, 0, Math.PI * 2, false, 0);
  // Drop duplicate closing endpoint before passing to closed CatmullRomCurve3
  const pts2D = curve2D.getPoints(segments).slice(0, -1);
  const pts3D = pts2D.map((p) => new THREE.Vector3(p.x, p.y, 0));
  const curve3D = new THREE.CatmullRomCurve3(pts3D, true);
  return new THREE.TubeGeometry(curve3D, segments, tubeRadius, 12, true);
}

export function SculptureModel({
  pointerRef,
  isMobile = false,
  isTablet = false,
  reducedMotion = false
}) {
  const rootRef = useRef(null);
  const ribbonGroupRef = useRef(null);
  const mainSphereRef = useRef(null);
  const orbitSpheresRef = useRef([]);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const capsuleRef = useRef(null);

  const smoothPointerRef = useRef({ x: 0, y: 0 });

  const { map: ribbonMap, alphaMap: ribbonAlphaMap } = useMemo(
    () => createSatinRibbonTextures(),
    []
  );
  const pearlTex = useMemo(() => createPearlSphereTexture(), []);

  const geometries = useMemo(() => {
    const lengthSegs = isMobile ? 76 : isTablet ? 96 : 124;
    const widthSegs = isMobile ? 12 : 18;

    const primaryRibbon = createSculptedRibbonGeometry({
      points: [
        new THREE.Vector3(-0.36, -1.68, -0.18),
        new THREE.Vector3(-0.68, -1.08, 0.34),
        new THREE.Vector3(-0.46, -0.34, 0.56),
        new THREE.Vector3(0.08, 0.28, 0.22),
        new THREE.Vector3(0.48, 0.88, -0.32),
        new THREE.Vector3(0.16, 1.46, -0.14),
        new THREE.Vector3(-0.22, 1.66, 0.24)
      ],
      lengthSegs,
      widthSegs,
      baseWidth: 0.9,
      twistTurns: 1.05
    });

    const secondaryRibbon = createSculptedRibbonGeometry({
      points: [
        new THREE.Vector3(0.42, -1.48, 0.24),
        new THREE.Vector3(0.64, -0.78, -0.26),
        new THREE.Vector3(0.24, -0.12, -0.52),
        new THREE.Vector3(-0.34, 0.42, -0.18),
        new THREE.Vector3(-0.52, 1.02, 0.26),
        new THREE.Vector3(-0.14, 1.48, 0.14)
      ],
      lengthSegs,
      widthSegs,
      baseWidth: 0.66,
      twistTurns: -0.88,
      initialNormal: new THREE.Vector3(-0.3, 0.2, 0.93).normalize()
    });

    const ringSegs = isMobile ? 96 : 140;
    const outerRing = createEllipticalRingGeometry(1.74, 0.92, 0.011, ringSegs);
    const innerRing = createEllipticalRingGeometry(1.44, 0.74, 0.0095, ringSegs);

    return { primaryRibbon, secondaryRibbon, outerRing, innerRing };
  }, [isMobile, isTablet]);

  const materials = useMemo(() => {
    const primaryRibbonMat = new THREE.MeshPhysicalMaterial({
      map: ribbonMap || null,
      alphaMap: ribbonAlphaMap || null,
      color: '#D7E0FA',
      transparent: true,
      roughness: 0.24,
      metalness: 0.02,
      clearcoat: 0.85,
      clearcoatRoughness: 0.15,
      sheen: 1.0,
      sheenRoughness: 0.32,
      sheenColor: '#C7B9F2',
      iridescence: 0.36,
      iridescenceIOR: 1.3,
      envMapIntensity: 1.25,
      side: THREE.DoubleSide,
      depthWrite: false
    });

    const secondaryRibbonMat = new THREE.MeshPhysicalMaterial({
      map: ribbonMap || null,
      alphaMap: ribbonAlphaMap || null,
      color: '#CFC4F6',
      transparent: true,
      opacity: 0.82,
      roughness: 0.26,
      metalness: 0.02,
      clearcoat: 0.8,
      clearcoatRoughness: 0.18,
      sheen: 1.0,
      sheenRoughness: 0.34,
      sheenColor: '#A9B8EC',
      iridescence: 0.32,
      envMapIntensity: 1.2,
      side: THREE.DoubleSide,
      depthWrite: false
    });

    const pearlSphereMat = new THREE.MeshPhysicalMaterial({
      map: pearlTex || null,
      color: '#E5ECFE',
      roughness: 0.1,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      sheen: 0.65,
      sheenColor: '#C7B9F2',
      sheenRoughness: 0.25,
      iridescence: 0.26,
      iridescenceIOR: 1.32,
      envMapIntensity: 1.35
    });

    const frostedCapsuleMat = new THREE.MeshPhysicalMaterial({
      color: '#EBF0FB',
      roughness: 0.24,
      metalness: 0.04,
      clearcoat: 0.85,
      clearcoatRoughness: 0.16,
      transparent: true,
      opacity: 0.88,
      envMapIntensity: 1.2
    });

    const ringMat = new THREE.MeshPhysicalMaterial({
      color: '#E4E9F6',
      roughness: 0.2,
      metalness: 0.32,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.3
    });

    return {
      primaryRibbonMat,
      secondaryRibbonMat,
      pearlSphereMat,
      frostedCapsuleMat,
      ringMat
    };
  }, [ribbonMap, ribbonAlphaMap, pearlTex]);

  // Clean GPU resource disposal on unmount
  useEffect(() => {
    return () => {
      geometries.primaryRibbon.dispose();
      geometries.secondaryRibbon.dispose();
      geometries.outerRing.dispose();
      geometries.innerRing.dispose();
      Object.values(materials).forEach((m) => m.dispose());
      ribbonMap?.dispose();
      ribbonAlphaMap?.dispose();
      pearlTex?.dispose();
    };
  }, [geometries, materials, ribbonMap, ribbonAlphaMap, pearlTex]);

  const satelliteSpheres = useMemo(
    () => [
      {
        id: 'upper-right',
        pos: [1.02, 0.56, -0.22],
        radius: 0.25,
        parallax: { x: 0.16, y: 0.12 },
        phase: 0.4
      },
      {
        id: 'lower-left',
        pos: [-1.06, -0.76, 0.32],
        radius: 0.21,
        parallax: { x: 0.22, y: 0.14 },
        phase: 2.1
      },
      {
        id: 'lower-right',
        pos: [0.96, -0.94, 0.26],
        radius: 0.18,
        parallax: { x: 0.19, y: 0.11 },
        phase: 3.8
      }
    ],
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const pointer = pointerRef?.current || { x: 0, y: 0, active: false };

    const targetPX = pointer.active && !reducedMotion ? pointer.x : 0;
    const targetPY = pointer.active && !reducedMotion ? pointer.y : 0;
    const damp = pointer.active ? 3.8 : 2.2;

    smoothPointerRef.current.x = THREE.MathUtils.lerp(
      smoothPointerRef.current.x,
      targetPX,
      dt * damp
    );
    smoothPointerRef.current.y = THREE.MathUtils.lerp(
      smoothPointerRef.current.y,
      targetPY,
      dt * damp
    );

    const px = smoothPointerRef.current.x;
    const py = smoothPointerRef.current.y;

    // Restrained whole-sculpture rotation and slow ambient sway
    if (rootRef.current) {
      const ambientY = reducedMotion ? 0 : Math.sin(t * 0.28) * 0.08;
      const ambientX = reducedMotion ? 0 : Math.cos(t * 0.24) * 0.03;
      rootRef.current.rotation.y = ambientY + px * 0.22;
      rootRef.current.rotation.x = ambientX - py * 0.12;
      rootRef.current.position.y = reducedMotion ? 0 : Math.sin(t * 0.55) * 0.04;
    }

    // Subtle parallax between ribbon sculpture and spheres
    if (ribbonGroupRef.current && !reducedMotion) {
      ribbonGroupRef.current.position.x = -px * 0.06;
      ribbonGroupRef.current.position.y = -py * 0.04 + Math.sin(t * 0.45) * 0.025;
      ribbonGroupRef.current.rotation.z = Math.sin(t * 0.3) * 0.03;
    }

    if (mainSphereRef.current && !reducedMotion) {
      mainSphereRef.current.position.x = 0.02 + px * 0.09;
      mainSphereRef.current.position.y = -0.02 + py * 0.06 + Math.cos(t * 0.6) * 0.025;
    }

    orbitSpheresRef.current.forEach((mesh, idx) => {
      const spec = satelliteSpheres[idx];
      if (!mesh || !spec || reducedMotion) return;
      mesh.position.x = spec.pos[0] + px * spec.parallax.x;
      mesh.position.y =
        spec.pos[1] + py * spec.parallax.y + Math.sin(t * 0.65 + spec.phase) * 0.04;
    });

    if (capsuleRef.current && !reducedMotion) {
      capsuleRef.current.position.x = -1.04 + px * 0.11;
      capsuleRef.current.position.y = 0.84 + py * 0.08 + Math.sin(t * 0.5 + 1.2) * 0.035;
    }

    // Delicate orbital ring breathing & slow rotation
    if (ring1Ref.current && !reducedMotion) {
      ring1Ref.current.rotation.z = 0.52 + t * 0.035;
      ring1Ref.current.rotation.x = 0.58 + py * 0.08;
    }
    if (ring2Ref.current && !reducedMotion) {
      ring2Ref.current.rotation.z = -0.32 - t * 0.028;
      ring2Ref.current.rotation.y = 0.32 + px * 0.08;
    }
  });

  const sphereSegs = isMobile ? 28 : 48;

  return (
    <group ref={rootRef}>
      {/* Central Dominant Glossy Pearl Sphere */}
      <mesh
        ref={mainSphereRef}
        position={[0.02, -0.02, 0.04]}
        material={materials.pearlSphereMat}
      >
        <sphereGeometry args={[0.62, sphereSegs, sphereSegs]} />
      </mesh>

      {/* Supporting Pearl Spheres at Varied Depths */}
      {satelliteSpheres.map((s, idx) => {
        if (isMobile && idx === 2) return null;
        return (
          <mesh
            key={s.id}
            ref={(el) => {
              orbitSpheresRef.current[idx] = el;
            }}
            position={s.pos}
            material={materials.pearlSphereMat}
          >
            <sphereGeometry args={[s.radius, 36, 36]} />
          </mesh>
        );
      })}

      {/* Subtle Frosted Capsule Accent (Upper-Left Balance) */}
      {!isMobile && (
        <mesh
          ref={capsuleRef}
          position={[-1.04, 0.84, -0.2]}
          rotation={[0.22, 0.18, -0.78]}
          material={materials.frostedCapsuleMat}
        >
          <capsuleGeometry args={[0.062, 0.38, 10, 24]} />
        </mesh>
      )}

      {/* Flowing Translucent Lavender & Periwinkle Satin Ribbons */}
      <group ref={ribbonGroupRef}>
        <mesh
          geometry={geometries.primaryRibbon}
          material={materials.primaryRibbonMat}
          renderOrder={2}
        />
        {!isMobile && (
          <mesh
            geometry={geometries.secondaryRibbon}
            material={materials.secondaryRibbonMat}
            renderOrder={3}
          />
        )}
      </group>

      {/* Ultra-Thin Elliptical Orbital Rings */}
      <mesh
        ref={ring1Ref}
        geometry={geometries.outerRing}
        material={materials.ringMat}
        rotation={[0.58, 0.2, 0.52]}
      />
      {!isMobile && (
        <mesh
          ref={ring2Ref}
          geometry={geometries.innerRing}
          material={materials.ringMat}
          rotation={[-0.4, 0.32, -0.32]}
        />
      )}
    </group>
  );
}

export default SculptureModel;
