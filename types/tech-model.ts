export type Vec3 = [number, number, number];

export interface TechModel {
  name: string;
  modelPath: string;
  scale: number | Vec3;
  rotation: Vec3; // ✅ 반드시 3 elements
}
