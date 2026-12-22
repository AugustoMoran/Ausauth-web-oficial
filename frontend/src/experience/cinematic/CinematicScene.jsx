import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function range(progress, start, end) {
  if (progress <= start || progress >= end) return 0;
  const fade = (end - start) * 0.28;
  if (progress < start + fade) return (progress - start) / fade;
  if (progress > end - fade) return (end - progress) / fade;
  return 1;
}

function GlassShard({ progressRef, position, rotation, scale, windowRange, drift }) {
  const ref = useRef(null);

  useFrame(() => {
    const node = ref.current;
    if (!node) return;
    const progress = progressRef.current;
    const visible = range(progress, windowRange[0], windowRange[1]);
    node.visible = visible > 0.01;
    node.material.opacity = visible * 0.78;
    node.position.set(
      position[0] + drift[0] * progress,
      position[1] + Math.sin(progress * Math.PI) * drift[1],
      position[2] + drift[2] * progress
    );
    node.rotation.set(
      rotation[0] + progress * 0.35,
      rotation[1] + progress * 0.8,
      rotation[2]
    );
    node.scale.setScalar(scale * (0.86 + visible * 0.18));
  });

  return (
    <mesh ref={ref} position={position} rotation={rotation}>
      <boxGeometry args={[1.45, 0.9, 0.1]} />
      <meshPhysicalMaterial
        color="#b7ecff"
        emissive="#1EB6FF"
        emissiveIntensity={0.18}
        transparent
        opacity={0}
        roughness={0.06}
        metalness={0.2}
        transmission={0.55}
        thickness={0.5}
        clearcoat={1}
      />
    </mesh>
  );
}

function ApproachChip({ progressRef }) {
  const ref = useRef(null);

  useFrame(() => {
    const node = ref.current;
    if (!node) return;
    const progress = progressRef.current;
    const visible = range(progress, 0.12, 0.28);
    const local = THREE.MathUtils.clamp((progress - 0.12) / 0.16, 0, 1);
    node.visible = visible > 0.01;
    node.material.opacity = visible * 0.85;
    node.position.set(2.4 - local * 1.5, -0.15 + local * 0.2, -1.2 + local * 1.6);
    node.rotation.set(0.3, local * 1.4, 0.15);
    node.scale.setScalar(0.55 + local * 0.35);
  });

  return (
    <mesh ref={ref}>
      <octahedronGeometry args={[0.55, 0]} />
      <meshPhysicalMaterial color="#7fd4ff" transparent opacity={0} roughness={0.12} metalness={0.35} transmission={0.4} thickness={0.3} />
    </mesh>
  );
}

function LightLine({ progressRef }) {
  const ref = useRef(null);
  const geometry = useMemo(() => {
    const points = [
      new THREE.Vector3(-2.6, -0.8, -1.4),
      new THREE.Vector3(-1.1, 0.15, -0.4),
      new THREE.Vector3(0.2, -0.05, 0.2),
      new THREE.Vector3(1.6, 0.55, -0.2),
      new THREE.Vector3(2.8, -0.35, -1.1),
    ];
    return new THREE.BufferGeometry().setFromPoints(points);
  }, []);

  useFrame(() => {
    const line = ref.current;
    if (!line) return;
    const visible = range(progressRef.current, 0.02, 0.24);
    line.visible = visible > 0.01;
    line.material.opacity = visible * 0.95;
  });

  return (
    <line ref={ref} geometry={geometry}>
      <lineBasicMaterial color="#1EB6FF" transparent opacity={0} />
    </line>
  );
}

function DepthParticles({ progressRef }) {
  const ref = useRef(null);
  const positions = useMemo(() => {
    const data = new Float32Array(160 * 3);
    for (let i = 0; i < 160; i += 1) {
      data[i * 3] = (Math.random() - 0.5) * 8;
      data[i * 3 + 1] = (Math.random() - 0.5) * 4.5;
      data[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    return data;
  }, []);

  useFrame(() => {
    const points = ref.current;
    if (!points) return;
    const progress = progressRef.current;
    const visible = Math.max(range(progress, 0.04, 0.34), range(progress, 0.5, 0.76) * 0.55);
    points.visible = visible > 0.01;
    points.material.opacity = visible * 0.55;
    points.rotation.y = progress * 0.25;
    points.position.z = progress * 0.4;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#8ad8ff" size={0.025} transparent opacity={0} depthWrite={false} />
    </points>
  );
}

export default function CinematicScene({ progressRef }) {
  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[1.5, 1.2, 3]} intensity={12} color="#1EB6FF" />
      <pointLight position={[-2, -0.6, 2]} intensity={6} color="#7C5CFF" />
      <GlassShard progressRef={progressRef} position={[-2.15, 0.55, 0.4]} rotation={[0.2, 0.5, -0.1]} scale={1.05} windowRange={[0.02, 0.22]} drift={[0.12, 0.1, 0.2]} />
      <GlassShard progressRef={progressRef} position={[2.2, -0.35, 0.2]} rotation={[-0.15, -0.4, 0.2]} scale={0.92} windowRange={[0.04, 0.24]} drift={[-0.14, 0.08, 0.18]} />
      <GlassShard progressRef={progressRef} position={[-2.45, -0.55, -0.2]} rotation={[0.1, 0.2, 0.3]} scale={0.78} windowRange={[0.5, 0.74]} drift={[0.08, 0.05, 0.1]} />
      <GlassShard progressRef={progressRef} position={[2.5, 0.7, -0.3]} rotation={[-0.2, -0.3, -0.15]} scale={0.74} windowRange={[0.52, 0.74]} drift={[-0.06, 0.05, 0.1]} />
      <ApproachChip progressRef={progressRef} />
      <LightLine progressRef={progressRef} />
      <DepthParticles progressRef={progressRef} />
    </>
  );
}
