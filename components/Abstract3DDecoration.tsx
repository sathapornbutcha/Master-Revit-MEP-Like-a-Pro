"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTheme } from "next-themes";
import * as THREE from "three";

/**
 * Dynamo-style network: nodes connected by lines, slowly rotating.
 * Geometry is generated once (useMemo). Pure points + lineSegments —
 * no shadows, no lights — cheap on the GPU.
 */
function NodeNetwork({ spin, nodeColor, lineColor }: { spin: boolean; nodeColor: string; lineColor: string }) {
  const group = useRef<THREE.Group>(null);

  const { nodeGeo, lineGeo } = useMemo(() => {
    const N = 14;
    const pts: THREE.Vector3[] = [];
    // Deterministic-ish spread so the layout looks intentional.
    for (let i = 0; i < N; i++) {
      pts.push(new THREE.Vector3(
        (Math.random() - 0.5) * 4.2,
        (Math.random() - 0.5) * 4.2,
        (Math.random() - 0.5) * 4.2,
      ));
    }
    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute("position", new THREE.Float32BufferAttribute(pts.flatMap((p) => [p.x, p.y, p.z]), 3));

    const edges: number[] = [];
    for (let i = 0; i < N; i++) {
      for (let j = i + 1; j < N; j++) {
        if (pts[i].distanceTo(pts[j]) < 2.1) {
          edges.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(edges, 3));

    return { nodeGeo, lineGeo };
  }, []);

  // Dispose GPU buffers on unmount.
  useEffect(() => () => { nodeGeo.dispose(); lineGeo.dispose(); }, [nodeGeo, lineGeo]);

  useFrame((_, delta) => {
    if (group.current && spin) {
      group.current.rotation.y += delta * 0.15;
      group.current.rotation.x += delta * 0.05;
    }
  });

  return (
    <group ref={group}>
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial color={lineColor} transparent opacity={0.4} />
      </lineSegments>
      <points geometry={nodeGeo}>
        <pointsMaterial color={nodeColor} size={0.17} sizeAttenuation transparent opacity={0.95} />
      </points>
    </group>
  );
}

export function Abstract3DDecoration({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    // prefers-reduced-motion → freeze
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onMq = () => setReduced(mq.matches);
    mq.addEventListener("change", onMq);

    // Pause when tab is hidden
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);

    // Pause when scrolled off-screen
    let io: IntersectionObserver | undefined;
    if (ref.current) {
      io = new IntersectionObserver(
        ([e]) => setVisible(e.isIntersecting && !document.hidden),
        { threshold: 0.05 },
      );
      io.observe(ref.current);
    }
    return () => {
      mq.removeEventListener("change", onMq);
      document.removeEventListener("visibilitychange", onVis);
      io?.disconnect();
    };
  }, []);

  const spin = visible && !reduced;
  const isLight = resolvedTheme === "light";

  return (
    <div ref={ref} className={className} aria-hidden style={{ pointerEvents: "none" }}>
      <Canvas
        dpr={[1, 1.5]}
        frameloop={spin ? "always" : "demand"}
        camera={{ position: [0, 0, 7], fov: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        style={{ background: "transparent" }}
      >
        <NodeNetwork
          spin={spin}
          nodeColor={isLight ? "#EA580C" : "#FF6B35"}
          lineColor={isLight ? "#94A3B8" : "#5B6173"}
        />
      </Canvas>
    </div>
  );
}
