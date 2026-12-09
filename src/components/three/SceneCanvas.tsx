"use client";
import { Bounds, Center, ContactShadows, Environment, Lightformer, OrbitControls, PerformanceMonitor, useGLTF } from "@react-three/drei";
import { Canvas, type RootState } from "@react-three/fiber";
import { Component, Suspense, useEffect, useState, type ReactNode } from "react";
import { SWEEP, type CameraAngle, type LightingPreset } from "@/lib/types";

export type StageOptions = {
  lighting?: LightingPreset | null;
  camera?: CameraAngle | null;
  autoRotate?: boolean | null;
};

const CAMERA: Record<CameraAngle, [number, number, number]> = {
  front: [0, 0.2, 4],
  "three-quarter": [2.6, 1.4, 3.2],
  top: [1.4, 3.4, 2.4],
};

function Model({ src, onLoaded }: { src: string; onLoaded?: () => void }) {
  // Draco off (we ship Meshopt, decoded locally); Meshopt on.
  const { scene } = useGLTF(src, false, true);
  useEffect(() => {
    onLoaded?.();
    return () => useGLTF.clear(src);
  }, [src, onLoaded]);
  return <primitive object={scene} />;
}

/** Procedural studio lighting: no HDR download, reflections match the light backdrop. */
function Lighting({ preset }: { preset: LightingPreset }) {
  return (
    <>
      <ambientLight intensity={preset === "soft" ? 0.6 : 0.25} />
      <Environment resolution={256} frames={1}>
        {preset === "studio" && (
          <>
            <Lightformer form="rect" intensity={3} position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[8, 8, 1]} />
            <Lightformer form="rect" intensity={1.5} position={[-5, 1, 1]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
            <Lightformer form="rect" intensity={1.5} position={[5, 1, 1]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} />
          </>
        )}
        {preset === "soft" && (
          <Lightformer form="ring" intensity={1.6} position={[0, 4, 4]} scale={10} onUpdate={(self) => self.lookAt(0, 0, 0)} />
        )}
        {preset === "contrast" && (
          <>
            <Lightformer form="rect" intensity={5} position={[3, 3, 3]} scale={[3, 3, 1]} onUpdate={(self) => self.lookAt(0, 0, 0)} />
            <Lightformer form="rect" intensity={2} position={[-4, 2, -3]} scale={[1, 6, 1]} onUpdate={(self) => self.lookAt(0, 0, 0)} />
          </>
        )}
      </Environment>
    </>
  );
}

class StageBoundary extends Component<{ fallback: ReactNode; onError?: (e: unknown) => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    this.props.onError?.(error);
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export type SceneCanvasProps = StageOptions & {
  src: string;
  label: string;
  fallback: ReactNode;
  /** Pause rendering (off-screen or hidden). */
  active?: boolean;
  /** Needed only for capturing posters in the admin. */
  preserveDrawingBuffer?: boolean;
  onError?: (e: unknown) => void;
  onCreated?: (state: RootState) => void;
  onLoaded?: () => void;
};

/**
 * The one canvas on a page. Rules from the project memory: demand frameloop unless auto-rotating,
 * DPR clamped to 1-2 and lowered by PerformanceMonitor, paused off-screen, poster on any failure.
 */
export default function SceneCanvas({
  src,
  label,
  fallback,
  lighting,
  camera,
  autoRotate,
  active = true,
  preserveDrawingBuffer = false,
  onError,
  onCreated,
  onLoaded,
}: SceneCanvasProps) {
  const [dpr, setDpr] = useState(1.5);
  const [lost, setLost] = useState(false);
  const frameloop = !active ? "never" : autoRotate ? "always" : "demand";

  if (lost) return <>{fallback}</>;
  return (
    <StageBoundary fallback={fallback} onError={onError}>
      <Canvas
        aria-label={label}
        role="img"
        frameloop={frameloop}
        dpr={[1, Math.min(dpr, 2)]}
        camera={{ position: CAMERA[camera ?? "three-quarter"], fov: 30, near: 0.01, far: 200 }}
        gl={{ antialias: true, preserveDrawingBuffer, powerPreference: "high-performance" }}
        onCreated={(state) => {
          state.gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            setLost(true);
            onError?.(new Error("WebGL context lost"));
          });
          onCreated?.(state);
        }}
      >
        <color attach="background" args={[SWEEP]} />
        <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(2)} />
        <Lighting preset={lighting ?? "studio"} />
        <Suspense fallback={null}>
          <Bounds fit clip observe margin={1.15}>
            <Center top>
              <Model src={src} onLoaded={onLoaded} />
            </Center>
          </Bounds>
          <ContactShadows frames={1} position={[0, 0, 0]} opacity={0.35} scale={10} blur={2.4} far={4} resolution={512} color="#11151a" />
        </Suspense>
        <OrbitControls makeDefault enablePan={false} autoRotate={Boolean(autoRotate)} autoRotateSpeed={0.8} minPolarAngle={0.15} maxPolarAngle={Math.PI / 2 - 0.05} />
      </Canvas>
    </StageBoundary>
  );
}
