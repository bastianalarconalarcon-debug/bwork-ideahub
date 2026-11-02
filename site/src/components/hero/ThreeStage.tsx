"use client";

import { useEffect, useMemo, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { MotionValue } from "motion/react";
import { createIdeaHubScene } from "@/lib/scene/ideahub-scene";
import meta from "@/lib/scene/b3-texture.json";

type Hub = ReturnType<typeof createIdeaHubScene>;
type Photos = { front: HTMLImageElement; rear: HTMLImageElement };

// Mismo fondo que el hero (perla) y que los frames de la secuencia.
const BACKGROUND = "#f6f5f2";

/** Toma el control del render de R3F y dibuja la escena del IdeaHub en la pose del scroll. */
function Driver({ progress, photos }: { progress: MotionValue<number>; photos: Photos }) {
  // R3F ya configura tone mapping ACES y salida sRGB, igual que el generador de frames.
  const { gl, size } = useThree();
  const hub: Hub = useMemo(
    () => createIdeaHubScene(gl, { ...photos, meta, background: BACKGROUND, light: true }),
    [gl, photos],
  );

  useEffect(() => {
    hub.setAspect(size.width / size.height);
  }, [hub, size]);

  // Prioridad 1: R3F deja de renderizar su escena y renderizamos la nuestra.
  useFrame(() => {
    hub.update(progress.get());
    gl.render(hub.scene, hub.camera);
  }, 1);

  return null;
}

const load = (src: string) => {
  const img = new Image();
  img.src = src;
  return img.decode().then(() => img);
};

export default function ThreeStage({ progress }: { progress: MotionValue<number> }) {
  const [photos, setPhotos] = useState<Photos | null>(null);

  useEffect(() => {
    Promise.all([load("/assets/render/b3-front.webp"), load("/assets/render/b3-rear.webp")]).then(([front, rear]) =>
      setPhotos({ front, rear }),
    );
  }, []);

  return (
    <div className="absolute inset-0" aria-hidden="true">
      {photos && (
        <Canvas dpr={[1, 2]} gl={{ antialias: true }}>
          <Driver progress={progress} photos={photos} />
        </Canvas>
      )}
    </div>
  );
}
