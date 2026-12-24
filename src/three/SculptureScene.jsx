import { Component, Suspense, useEffect, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import SculptureModel from './SculptureModel';
import SculptureFallback from '../components/SculptureFallback';

function CameraRig({ position }) {
  const { camera } = useThree();
  useEffect(() => {
    camera.position.set(position[0], position[1], position[2]);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }, [camera, position]);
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

export function SculptureScene({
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
    return <SculptureFallback compact={isMobile} />;
  }

  const cameraPosition = isMobile ? [0, 0.05, 5.55] : isTablet ? [0, 0.05, 5.15] : [0, 0.04, 4.9];

  return (
    <CanvasErrorBoundary fallback={<SculptureFallback compact={isMobile} />}>
      <Suspense fallback={<SculptureFallback compact={isMobile} />}>
        <Canvas
          className="hero-three-canvas"
          style={{ width: '100%', height: '100%', display: 'block' }}
          dpr={isMobile ? [1, 1.3] : isTablet ? [1, 1.5] : [1, 1.85]}
          frameloop={isInView ? 'always' : 'never'}
          camera={{ position: cameraPosition, fov: isMobile ? 38 : 35, near: 0.1, far: 40 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance'
          }}
        >
          <CameraRig position={cameraPosition} />

          {/* Soft Porcelain Studio Lighting */}
          <ambientLight intensity={0.78} color="#F7F8FD" />
          <hemisphereLight args={['#FFFFFF', '#CFD8F4', 0.82]} />

          <directionalLight position={[-4.5, 5.5, 5.0]} intensity={1.25} color="#FFFFFF" />
          <directionalLight position={[5.0, 2.0, 3.0]} intensity={0.75} color="#DCE4FB" />
          <directionalLight position={[0, -3.5, 2.5]} intensity={0.45} color="#C7B9F2" />

          {/* Soft Porcelain Studio Reflections for Pearl & Satin Materials */}
          <Environment resolution={128}>
            {/* Overhead softbox */}
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#FFFFFF"
              scale={[7, 4, 1]}
              position={[0, 5.5, 1.5]}
              rotation={[Math.PI / 2, 0, 0]}
            />
            {/* Key circular highlight upper-left (creates glossy pearl catchlight) */}
            <Lightformer
              form="circle"
              intensity={3.6}
              color="#FFFFFF"
              scale={2.4}
              position={[-2.6, 2.8, 4.4]}
              target={[0, 0, 0]}
            />
            {/* Soft periwinkle fill right */}
            <Lightformer
              form="rect"
              intensity={1.7}
              color="#BAC8F6"
              scale={[4.5, 5.5, 1]}
              position={[5.0, 0.8, 1.5]}
              target={[0, 0, 0]}
            />
            {/* Soft lavender rim back */}
            <Lightformer
              form="ring"
              intensity={1.4}
              color="#D4C9F7"
              scale={4.8}
              position={[0.5, 1.4, -5.2]}
              target={[0, 0, 0]}
            />
            {/* Porcelain floor bounce (prevents dark undersides on translucent spheres) */}
            <Lightformer
              form="rect"
              intensity={1.25}
              color="#EAEFFA"
              scale={[10, 10, 1]}
              position={[0, -4.4, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
            />
          </Environment>

          <SculptureModel
            pointerRef={pointerRef}
            isMobile={isMobile}
            isTablet={isTablet}
            reducedMotion={reducedMotion}
          />

          {/* Subtle Airy Studio Floor Shadow */}
          {!isMobile && (
            <ContactShadows
              position={[0, -1.92, 0]}
              opacity={0.14}
              scale={6.8}
              blur={3.1}
              far={3.8}
              frames={1}
              color="#8E9EC7"
            />
          )}
        </Canvas>
      </Suspense>
    </CanvasErrorBoundary>
  );
}

export default SculptureScene;
