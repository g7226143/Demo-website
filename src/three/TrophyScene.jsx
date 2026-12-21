import { Component, Suspense, useEffect, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import TrophyModel from './TrophyModel';
import MedalModel from './MedalModel';
import TrophyFallback from '../components/TrophyFallback';

function CameraRig({ position, target }) {
  const { camera } = useThree();
  useEffect(() => {
    camera.position.set(position[0], position[1], position[2]);
    camera.lookAt(target[0], target[1], target[2]);
    camera.updateProjectionMatrix();
  }, [camera, position, target]);
  return null;
}

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function checkWebGLAvailable() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

function checkLowPowerDevice() {
  if (typeof navigator === 'undefined') return false;
  const cores = navigator.hardwareConcurrency || 4;
  const memory = navigator.deviceMemory || 4;
  return cores <= 2 || memory <= 2;
}

export function TrophyScene({
  pointerRef,
  isMobile = false,
  isTablet = false,
  reducedMotion = false,
  isInView = true
}) {
  const [webglReady, setWebglReady] = useState(true);
  const [lowPower, setLowPower] = useState(false);

  useEffect(() => {
    setWebglReady(checkWebGLAvailable());
    setLowPower(checkLowPowerDevice());
  }, []);

  if (reducedMotion || !webglReady || (isMobile && lowPower)) {
    return <TrophyFallback compact={isMobile} />;
  }

  const cameraPosition = isMobile ? [0.15, 0.78, 5.7] : isTablet ? [0.2, 0.72, 5.35] : [0.22, 0.68, 5.1];
  const cameraTarget = [0.05, 0.06, 0];

  return (
    <CanvasErrorBoundary fallback={<TrophyFallback compact={isMobile} />}>
      <Suspense fallback={<TrophyFallback compact={isMobile} />}>
        <Canvas
          className="hero-three-canvas"
          style={{ width: '100%', height: '100%', display: 'block' }}
          dpr={isMobile ? [1, 1.25] : isTablet ? [1, 1.45] : [1, 1.75]}
          shadows={!isMobile}
          frameloop={isInView ? 'always' : 'never'}
          camera={{ position: cameraPosition, fov: isMobile ? 38 : 34, near: 0.1, far: 40 }}
          gl={{
            antialias: true,
            alpha: true,
            toneMappingExposure: 1.04,
            powerPreference: 'high-performance'
          }}
        >
          <CameraRig position={cameraPosition} target={cameraTarget} />

          {/* Controlled Studio Lighting */}
          <ambientLight intensity={0.28} color="#C9D6F0" />
          <hemisphereLight args={['#F5ECD7', '#0A1224', 0.42]} />

          {/* Warm Studio Key Light */}
          <directionalLight
            position={[4.5, 6.2, 4.8]}
            intensity={1.65}
            color="#FFF2D6"
            castShadow={!isMobile}
            shadow-mapSize={[1024, 1024]}
            shadow-bias={-0.0003}
          />

          {/* Subtle Cool Fill Light */}
          <directionalLight position={[-5.0, 2.6, 2.4]} intensity={0.62} color="#B4CAE8" />

          {/* Crisp Back-Rim Highlight */}
          <spotLight
            position={[-2.2, 4.5, -4.5]}
            angle={0.55}
            penumbra={0.85}
            intensity={1.8}
            color="#FFE2AD"
          />

          {/* Procedural Studio Softbox Environment for Realistic Metallic Gold Reflections */}
          <Environment resolution={128}>
            {/* Overhead warm studio softbox */}
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#FFF7E8"
              scale={[6.5, 2.8, 1]}
              position={[0, 5.5, 1.5]}
              rotation={[Math.PI / 2, 0, 0]}
            />
            {/* Key vertical specular strip (creates classic vertical highlights on gold chalice) */}
            <Lightformer
              form="rect"
              intensity={3.2}
              color="#FFE4B0"
              scale={[1.8, 6.5, 1]}
              position={[4.8, 1.6, 3.2]}
              target={[0, 0.2, 0]}
            />
            {/* Left cool bounce card */}
            <Lightformer
              form="rect"
              intensity={1.25}
              color="#8FAED9"
              scale={[3.2, 5.5, 1]}
              position={[-5.2, 1.2, 2.0]}
              target={[0, 0.2, 0]}
            />
            {/* Subtle rim ring */}
            <Lightformer
              form="ring"
              intensity={1.45}
              color="#FFF1D4"
              scale={4.5}
              position={[-1.2, 2.4, -5.0]}
              target={[0, 0.2, 0]}
            />
            {/* Deep studio floor reflection card to preserve dark metallic contrast */}
            <Lightformer
              form="rect"
              intensity={0.18}
              color="#0D162B"
              scale={[10, 10, 1]}
              position={[0, -4.2, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
            />
          </Environment>

          {/* Dominant Central Trophy */}
          <group position={[0.1, -0.04, 0]}>
            <TrophyModel
              pointerRef={pointerRef}
              isMobile={isMobile}
              reducedMotion={reducedMotion}
            />
          </group>

          {/* Supporting Academic Medals (Varied Depths & Finishes) */}
          <MedalModel
            variant="gold"
            emblem="star"
            position={isMobile ? [-1.18, 0.62, -0.35] : [-1.46, 0.64, -0.48]}
            baseRotation={[0.08, 0.34, 0.08]}
            scale={isMobile ? 0.64 : 0.78}
            floatPhase={0.4}
            floatAmp={0.036}
            parallax={{ x: 0.14, y: 0.09 }}
            ribbonColor="#132245"
            pointerRef={pointerRef}
            reducedMotion={reducedMotion}
          />

          {!isMobile && (
            <MedalModel
              variant="silver"
              emblem="laurel"
              position={[1.56, 0.2, 0.42]}
              baseRotation={[-0.06, -0.36, -0.08]}
              scale={0.74}
              floatPhase={2.1}
              floatAmp={0.042}
              parallax={{ x: 0.26, y: 0.16 }}
              ribbonColor="#521B28"
              pointerRef={pointerRef}
              reducedMotion={reducedMotion}
            />
          )}

          {!isMobile && !isTablet && (
            <MedalModel
              variant="gold"
              emblem="crest"
              position={[-1.24, -0.78, 0.62]}
              baseRotation={[-0.09, 0.28, -0.06]}
              scale={0.65}
              floatPhase={3.7}
              floatAmp={0.032}
              parallax={{ x: 0.31, y: 0.18 }}
              ribbonColor="#162952"
              pointerRef={pointerRef}
              reducedMotion={reducedMotion}
            />
          )}

          {/* Grounded Soft Studio Contact Shadow */}
          {!isMobile && (
            <ContactShadows
              position={[0.1, -1.62, 0]}
              opacity={0.48}
              scale={7.2}
              blur={2.4}
              far={3.5}
              frames={1}
              color="#040812"
            />
          )}
        </Canvas>
      </Suspense>
    </CanvasErrorBoundary>
  );
}

export default TrophyScene;
