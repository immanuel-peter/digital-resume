type LayerRow = [layer: number, depth: number, recognition: number, gqa: number, recognitionZ: number, gqaZ: number, spatial: number];

const RAW: { name: string; geometryPeak: number; layers: LayerRow[] }[] = [
  { name: "DINOv3", geometryPeak: 18, layers: [[6, 0.25, 0.4545, 0.3376, -1.7092, -1.4865, 0.5492], [18, 0.75, 0.8308, 0.3836, 0.3175, 0.1474, 0.6], [21, 0.875, 0.8884, 0.3797, 0.6277, 0.0092, 0.5724], [24, 1, 0.9137, 0.4169, 0.764, 1.3299, 0.5541]] },
  { name: "SigLIP2", geometryPeak: 10, layers: [[3, 0.111, 0.4636, 0.3435, -1.5881, -0.8958, 0.5622], [10, 0.37, 0.7303, 0.3707, -0.12, -0.2771, 0.594], [20, 0.741, 0.8983, 0.3602, 0.8048, -0.5165, 0.567], [27, 1, 0.9162, 0.4572, 0.9033, 1.6894, 0.5886]] },
  { name: "PE-Lang-L", geometryPeak: 14, layers: [[6, 0.261, 0.5038, 0.3249, -1.6893, -1.5544, 0.5162], [14, 0.609, 0.7986, 0.3576, 0.2075, -0.198, 0.5557], [20, 0.87, 0.8733, 0.3851, 0.6881, 0.9439, 0.5622], [23, 1, 0.8897, 0.3819, 0.7936, 0.8086, 0.5736]] },
  { name: "GLM 5.3 Flash", geometryPeak: 12, layers: [[6, 0.25, 0.5598, 0.3384, -1.5754, -0.4843, 0.5427], [12, 0.5, 0.7667, 0.3352, -0.1523, -0.5601, 0.5643], [21, 0.875, 0.9096, 0.4311, 0.8305, 1.7277, 0.5557], [24, 1, 0.9193, 0.33, 0.8972, -0.6833, 0.5454]] },
  { name: "Muse Glimmer", geometryPeak: 31, layers: [[12, 0.24, 0.4961, 0.326, -1.6087, -1.3067, 0.5222], [31, 0.62, 0.7581, 0.3557, -0.0662, -0.5064, 0.5854], [44, 0.88, 0.9029, 0.3916, 0.7862, 0.4635, 0.5822], [50, 1, 0.9203, 0.4245, 0.8887, 1.3496, 0.5681]] },
  { name: "Nemotron 3.5 Super", geometryPeak: 16, layers: [[8, 0.25, 0.6077, 0.3473, -1.6108, -0.6832, 0.5438], [16, 0.5, 0.7906, 0.3816, -0.063, 0.1965, 0.6054], [28, 0.875, 0.8949, 0.4342, 0.8196, 1.5426, 0.5757], [32, 1, 0.899, 0.3327, 0.8543, -1.0559, 0.6005]] },
];

export const RESEED_SWING = 0.039;

export const ENCODERS = RAW.map(({ name, geometryPeak, layers }) => {
  const rows = layers.map(([layer, depth, recognition, gqa, recognitionZ, gqaZ, spatial]) => ({ layer, depth, recognition, gqa, recognitionZ, gqaZ, spatial }));
  const top = (key: "recognition" | "gqa" | "spatial") => rows.reduce((a, b) => (b[key] > a[key] ? b : a)).layer;
  const worstGqa = rows.reduce((a, b) => (b.gqa < a.gqa ? b : a)).layer;
  return { name, geometryPeak, layers: rows, recognitionPeak: top("recognition"), bestGqa: top("gqa"), bestSpatial: top("spatial"), worstGqa };
});
