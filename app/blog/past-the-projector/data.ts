import raw from "./data.json";

export type ModelId = "qwen3_8" | "qwen4_35b_a3b" | "inkling2_mini" | "muse_glimmer" | "gemma4_31b" | "nemotron3_omni" | "nemotron35_bolt" | "nemotron35_super";
export type SpatialTest = "diode" | "kitti" | "normal" | "navi" | "scannet" | "spair";
export type Test = "name1" | "name100" | "occ" | SpatialTest;
export type PairSet = "navi" | "scannet" | "spair";
export type PruneRule = "uniform" | "random" | "edges_first";
export type Channels = "raw" | "std";

type PerModel<T> = Record<ModelId, T>;
type Bound = (number | null)[];

/** Score `y` and change since the projector `d`, with its 95% interval, at each relative depth `x`. */
export type DepthCurve = { x: number[]; y: number[]; d: number[]; lo: Bound; hi: Bound };
type PairCurve = { x: number[] } & Record<"ab" | "abl" | "abh" | "abc" | "ba" | "bal" | "bah" | "bac", number[]>;
type Scoring = { first: number; full: number; proj: number; last: number; g: [number, number, number] };
/** Tokens kept `n`, KL `k` with interval `l`–`h`, same-top-word share `t` and accuracy `a`, for each entry of KEEP. */
type PruneCurve = Record<"n" | "k" | "t" | "a" | "l" | "h", number[]>;

type Data = {
  models: PerModel<{ n: string; layers: number; l: number[] }>;
  e1: Record<Test, PerModel<DepthCurve>>;
  std: Record<SpatialTest, PerModel<DepthCurve>>;
  e2: Record<PairSet, PerModel<PairCurve>>;
  e3: PerModel<Scoring[]>;
  e4: Partial<PerModel<{ g: number; c: Record<PruneRule, PruneCurve> }>>;
  agg: Record<"name1" | "name100" | "occ" | "depth" | "normal" | "match", { y: number[]; lo: number[]; hi: number[]; n: number }>;
  cnt: Record<Channels, Record<"worse" | "unclear" | "better", number[]>>;
};

export const DATA = raw as unknown as Data;
export const MODELS = DATA.models;
export const MODEL_IDS = Object.keys(MODELS) as ModelId[];
export const DEFAULT_MODEL: ModelId = "muse_glimmer";
export const KEEP = [100, 75, 50, 25, 10];

export const INK = "#10303c";
export const MUTE = "#4d6771";
export const GHOST = "#c2ced4";
export const HAIR = "#dde5e9";
export const BASE = "#a9bac2";
export const BEAM = "#ffe3a6";
export const WALL = "#e6ecef";
export const WHAT = "#b85c00";
export const WHERE = "#0a78a8";
export const WHERE_LIT = "#62bce0";

export const signed = (v: number, digits = 1) => {
  const s = Math.abs(v).toFixed(digits);
  return Number(s) === 0 ? s : (v > 0 ? "+" : "−") + s;
};

export const depthName = (step: number) => (step === 0 ? "Projector" : step === 8 ? "Last layer" : `Depth ${step} of 8`);
