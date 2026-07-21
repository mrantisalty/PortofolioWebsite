"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, MeshTransmissionMaterial, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

type CubeConfig = {
  shape: "cube" | "torus";
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  tint: string;
  drift: number;
  parallax: number;
  spin: [number, number, number];
};

function createSeededRandom(seed: number) {
  let value = seed;

  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function randomInRange(random: () => number, min: number, max: number) {
  return min + (max - min) * random();
}

function buildCubeConfigs(count = 12): CubeConfig[] {
  const random = createSeededRandom(20260717);
  const placedCubes: CubeConfig[] = [];

  const isTooClose = (candidate: CubeConfig) => {
    return placedCubes.some((placed) => {
      const dx = candidate.position[0] - placed.position[0];
      const dy = candidate.position[1] - placed.position[1];
      const dz = candidate.position[2] - placed.position[2];
      const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
      const minDistance = Math.max(candidate.scale[0], placed.scale[0]) * 0.9 + 1.2;

      return distance < minDistance;
    });
  };

  const createCandidate = (index: number): CubeConfig => {
    const placeNearEdge = index !== 0 && random() > 0.4;
    const sideX = random() > 0.5 ? 1 : -1;
    const sideY = random() > 0.5 ? 1 : -1;

    const x = index === 0
      ? -0.35
      : placeNearEdge
        ? sideX * randomInRange(random, 6.2, 9.4)
        : randomInRange(random, -5.2, 5.2);

    const y = index === 0
      ? 0.45
      : placeNearEdge
        ? sideY * randomInRange(random, 3.2, 5.8)
        : randomInRange(random, -3.6, 3.6);

    const z = randomInRange(random, -4.0, -0.45);
    const size = index === 0 ? 1.4 : randomInRange(random, 0.8, 3.0);
    const tint = `hsl(${randomInRange(random, 210, 225)} 9% ${randomInRange(random, 55, 78)}%)`;
    const shapeRoll = random();

    let shape: CubeConfig["shape"] = "cube";
    if (index !== 0 && shapeRoll > 0.7) {
      shape = "torus";
    }

    return {
      shape,
      position: [x, y, z],
      rotation: [
        randomInRange(random, -0.7, 0.7),
        randomInRange(random, -0.9, 0.9),
        randomInRange(random, -0.45, 0.45),
      ],
      scale: [size, size, size],
      tint,
      drift: randomInRange(random, 0.28, 0.78),
      parallax: randomInRange(random, 0.45, 1.35),
      spin: [
        randomInRange(random, 0.0014, 0.003),
        randomInRange(random, 0.0014, 0.003),
        randomInRange(random, 0.0009, 0.0022),
      ],
    };
  };

  while (placedCubes.length < count) {
    const candidate = createCandidate(placedCubes.length);

    if (placedCubes.length === 0 || !isTooClose(candidate)) {
      placedCubes.push(candidate);
      continue;
    }

    for (let attempt = 0; attempt < 14; attempt += 1) {
      const retryCandidate = createCandidate(placedCubes.length);

      if (!isTooClose(retryCandidate)) {
        placedCubes.push(retryCandidate);
        break;
      }

      if (attempt === 13) {
        placedCubes.push({
          ...retryCandidate,
          position: [
            retryCandidate.position[0] > 0 ? retryCandidate.position[0] + 1 : retryCandidate.position[0] - 1,
            retryCandidate.position[1],
            retryCandidate.position[2],
          ],
        });
      }
    }
  }

  return placedCubes;
}

function GlassCube({
  config,
  index,
  scrollProgress,
}: {
  config: CubeConfig;
  index: number;
  scrollProgress: React.MutableRefObject<number>;
}) {
  const meshRef = useRef<THREE.Mesh | null>(null);
  const elapsedRef = useRef(0);

  useFrame((_, delta) => {
    if (!meshRef.current) {
      return;
    }

    elapsedRef.current += delta;
    const elapsed = elapsedRef.current;
    const { spin, drift, parallax, position } = meshRef.current.userData as {
      spin: [number, number, number];
      drift: number;
      parallax: number;
      position: [number, number, number];
    };

    meshRef.current.rotation.x += spin[0];
    meshRef.current.rotation.y += spin[1];
    meshRef.current.rotation.z += spin[2];
    meshRef.current.position.y =
      position[1] +
      Math.sin(elapsed * drift + index) * 0.08 +
      scrollProgress.current * parallax;
    meshRef.current.position.x = position[0] + Math.cos(elapsed * (drift * 0.55) + index) * 0.05;
  });

  return (
    <>
      {config.shape === "cube" ? (
        <RoundedBox
          ref={meshRef}
          position={config.position}
          rotation={config.rotation}
          scale={config.scale}
          args={[1, 1, 1]}
          radius={0.14}
          smoothness={5}
          userData={{
            spin: config.spin,
            drift: config.drift,
            parallax: config.parallax,
            position: config.position,
          }}
        >
          <MeshTransmissionMaterial
            color={config.tint}
            transmission={1}
            thickness={0.45}
            roughness={0.02}
            ior={1.2}
            chromaticAberration={0.035}
            distortion={0.28}
            distortionScale={0.7}
            anisotropy={0.35}
            temporalDistortion={0.12}
            backside
            backsideThickness={0.15}
            samples={8}
          />
        </RoundedBox>
      ) : (
        <mesh
          ref={meshRef}
          position={config.position}
          rotation={config.rotation}
          scale={config.scale}
          userData={{
            spin: config.spin,
            drift: config.drift,
            parallax: config.parallax,
            position: config.position,
          }}
        >
          <torusGeometry args={[0.55, 0.24, 32, 96]} />
          <MeshTransmissionMaterial
            color={config.tint}
            transmission={1}
            thickness={0.45}
            roughness={0.02}
            ior={1.2}
            chromaticAberration={0.035}
            distortion={0.28}
            distortionScale={0.7}
            anisotropy={0.35}
            temporalDistortion={0.12}
            backside
            backsideThickness={0.15}
            samples={8}
          />
        </mesh>
      )}
    </>
  );
}

function CubeField() {
  const cubeConfigs = useMemo(() => buildCubeConfigs(), []);
  const scrollProgress = useRef(0);

  useFrame((_, delta) => {
    const viewHeight = window.innerHeight || 1;
    const target = -(window.scrollY / viewHeight) * 2.8;
    scrollProgress.current = THREE.MathUtils.damp(scrollProgress.current, target, 6, delta);
  });

  return (
    <group>
      {cubeConfigs.map((config, index) => (
        <GlassCube
          key={`${index}-${config.position.join("-")}`}
          config={config}
          index={index}
          scrollProgress={scrollProgress}
        />
      ))}
    </group>
  );
}

function BackgroundWord() {
  const { viewport } = useThree();

  const wordTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 2048;
    canvas.height = 512;

    const context = canvas.getContext("2d");

    if (!context) {
      return null;
    }

    context.clearRect(0, 0, canvas.width, canvas.height);
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = '900 290px "Arial", sans-serif';
    context.letterSpacing = "22px";
    context.fillStyle = "rgba(255, 255, 255, 1)";
    context.fillText("FRONTEND", canvas.width / 2, canvas.height / 2);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = false;

    return texture;
  }, []);

  if (!wordTexture) {
    return null;
  }

  return (
    <mesh position={[0, 0.1, -6.6]} scale={[viewport.width * 1.62, viewport.width * 0.42, 1]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial
        map={wordTexture}
        color="#ffffff"
        transparent
        opacity={1}
        depthWrite={false}
        toneMapped={false}
        fog={false}
      />
    </mesh>
  );
}

export default function HeroGlassCubes() {
  return (
    <div className="hero-scene-canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.2, 11], fov: 42, near: 0.1, far: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 2]}
      >
        <color attach="background" args={["#050608"]} />
        <fog attach="fog" args={["#0d1017", 6, 20]} />
        <ambientLight intensity={0.72} />
        <directionalLight position={[5, 7, 4]} intensity={1.25} />
        <directionalLight position={[-6, -2, 3]} intensity={0.62} />
        <BackgroundWord />
        <CubeField />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}