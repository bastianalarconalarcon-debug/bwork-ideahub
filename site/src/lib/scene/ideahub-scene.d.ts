import type * as THREE from "three";

type Pose = {
  cam: number[];
  tgt: number[];
  place: number[];
  mplace: number[];
  yaw: number;
  power: number;
  board: number;
  stroke: number;
};

/** Medidas de las fotos oficiales (src/lib/scene/b3-texture.json). */
export type PhotoMeta = {
  front: { width: number; height: number };
  rear: { width: number; height: number };
  screen: { x: number; y: number; w: number; h: number };
  camera: { x: number; y: number };
};

export function poseAt(p: number): Pose;

export function createIdeaHubScene(
  renderer: THREE.WebGLRenderer,
  options?: {
    screenImage?: HTMLImageElement;
    model?: THREE.Object3D;
    front?: HTMLImageElement;
    rear?: HTMLImageElement;
    meta?: PhotoMeta;
    background?: THREE.ColorRepresentation;
    light?: boolean;
  },
): {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  update(p: number): void;
  setAspect(aspect: number): void;
};
