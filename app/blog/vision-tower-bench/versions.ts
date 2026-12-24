export const POSTPLAN_ASSETS = {
  fig1Protocol:
    "https://assets.postplan.link/01M1WPVYK88W93TH7WWNTVEBNP.png",
  fig2LabelBudget:
    "https://assets.postplan.link/01M1ZKW5D92ZQXYKDEP8HRN3HY.svg",
  fig3Peaks:
    "https://assets.postplan.link/01M1ZKW56506A2MAGZAC3JHH63.svg",
  fig4Forest:
    "https://assets.postplan.link/01M1ZKW4XEMK5TMMKG3ZFQK1CQ.svg",
  explorerSource:
    "https://assets.postplan.link/01M1ZKW5NQX9FGNR69CNXXE1HA.jpg",
  plateDinov2:
    "https://assets.postplan.link/01M1ZKW5VPD1MM76PATXV5Y92V.png",
  plateMuseGlimmer:
    "https://assets.postplan.link/01M1ZKW61HSD7YTE13H5RMH4W4.png",
  v2Fig2LabelBudget:
    "https://assets.postplan.link/01M36JSPGWWZRYHQJMF43NV510.svg",
  v2Fig3Peaks:
    "https://assets.postplan.link/01M36JSQ2RCX90B0TZA5Q5T76V.svg",
  v21Fig2LabelBudget:
    "https://assets.postplan.link/01M5C05KYZYZCW4KT2FRFXGV5A.svg",
  plateMinimaxM3:
    "https://assets.postplan.link/01M36JSQHRTJ9QFE7E3S5K7ACB.png",
  plateGlm53Flash:
    "https://assets.postplan.link/01M36JSQYMW3QBWYVRDBYZPHKB.png",
  v3Fig2Peaks:
    "https://assets.postplan.link/01M5P9SCWZ023KEVN2QCXGT80V.svg",
  v3Fig3TowerVsProjector:
    "https://assets.postplan.link/01M5P9SEF9TB9QRAYDKJEVPSN7.svg",
  v3Fig5LabelBudget:
    "https://assets.postplan.link/01M5P9SG0G5XRSXHVWW7J163WH.svg",
  plateDinov3:
    "https://assets.postplan.link/01M5BV9V591HRBYJ8B5FRJ8T64.png",
  plateNemotron35Super:
    "https://assets.postplan.link/01M5BV9TWPMRT5NFZVQHD2PHVJ.png",
  v4Fig2Peaks:
    "https://assets.postplan.link/01M7PQCEJZ8691P2NC9DC4E5DW.png",
  v4Fig3TowerVsProjector:
    "https://assets.postplan.link/01M7PZ213DHZXQDXC6PPX81DTR.png",
  v4Fig5Standardize:
    "https://assets.postplan.link/01M7PZ21AGN65RM1BK5YTKQZZ0.png",
  v4Fig6Scatter:
    "https://assets.postplan.link/01M7PZ20WACTYCNJPM59SMDM3G.png",
  v4Fig7LabelBudget:
    "https://assets.postplan.link/01M7PPSS71958ZDNC8KYBVJ6ZQ.png",
  v4Fig8Siblings:
    "https://assets.postplan.link/01M7PPSTQRJR4WNTXDK6DV296P.png",
  v41Fig2Peaks:
    "https://assets.postplan.link/01M92RHN8RKK002YX327Y3CPWD.png",
  v41Fig3TowerVsProjector:
    "https://assets.postplan.link/01M92RHNJG11735RZ4H1XJJNTP.png",
  v41Fig5Standardize:
    "https://assets.postplan.link/01M92RHNZHF7E244ND78PBAR7N.png",
  v41Fig6Scatter:
    "https://assets.postplan.link/01M92RHPCT64C9AEJECXYHE7CY.png",
  v41Fig7LabelBudget:
    "https://assets.postplan.link/01M92RHPR1K2K91CRYVR4BFNVZ.png",
  v41Fig8Siblings:
    "https://assets.postplan.link/01M92RHQ0Z373JDDG55QX7AGD3.png",
  v42Fig2Peaks:
    "https://assets.postplan.link/01MA1DCQ4MFFS6VPXBABWP5Q5K.png",
  v42Fig3TowerVsProjector:
    "https://assets.postplan.link/01MA1DCQNB5B5AFT4QTS2E18Q5.png",
  v42Fig5Standardize:
    "https://assets.postplan.link/01MA1DCRE7AP8AG485CC3PYEBT.png",
  v42Fig6Scatter:
    "https://assets.postplan.link/01MA1DCS4XQ5V76KG4501KFVYV.png",
  v42Fig7LabelBudget:
    "https://assets.postplan.link/01MA1DCSMW2JSEBG3Q35PMZ4E6.png",
  v42Fig8Siblings:
    "https://assets.postplan.link/01MA1DCT310F23XZRT2760VYFR.png",
  v5Fig2Peaks:
    "https://assets.postplan.link/01MAKGB8GAWGR0C1B7F0NZ7K7H.svg",
  v5Fig3TowerVsProjector:
    "https://assets.postplan.link/01MAKGB8WKV413DJARB9WMWAEM.svg",
  v5Fig5Standardize:
    "https://assets.postplan.link/01MAKGB9AJX6X4JK8M9K4XZZYX.svg",
  v5Fig6Scatter:
    "https://assets.postplan.link/01MAKGB9QP627SA7ZVJT5C17N0.svg",
  v5Fig7LabelBudget:
    "https://assets.postplan.link/01MAKGBA42HZZP1VJ3BD0W5ZDS.svg",
  v5Fig8Updates:
    "https://assets.postplan.link/01MAKGBAFM43BSTX4BGRY92S6T.svg",
} as const;

export interface VTBTableCell {
  value: string;
  star?: boolean;
}

export type VTBTableBadge = "new" | "updated";

export interface VTBTableRow {
  tower: string;
  cells: VTBTableCell[];
  muted?: boolean;
}

export interface VTBFigure {
  src: string;
  alt: string;
  label: string;
  title: string;
  /** Intrinsic size of an SVG that is fetched and inlined so its marks can be hovered. Its host must allow CORS. */
  svg?: { width: number; height: number };
  caption?: string;
  notes?: string[];
  wide?: boolean;
}

export type VTBMatrixTone = "pos" | "neg" | "unres";

export interface VTBMatrix {
  label: string;
  title: string;
  caption: string[];
  groups: { label: string; span: number }[];
  columns: string[];
  rows: { name: string; cells: { value: string; tone: VTBMatrixTone }[] }[];
  legend: Record<VTBMatrixTone, string>;
  wide?: boolean;
}

export type VTBResultBlock = { text: string } | { figure: VTBFigure } | { matrix: VTBMatrix };

export interface VTBResult {
  id: string;
  kicker: string;
  title: string;
  body: string;
  figure?: VTBFigure;
  matrix?: VTBMatrix;
  blocks?: VTBResultBlock[];
  separated?: boolean;
}

export interface VTBExplorerTower {
  key: string;
  buttonLabel: string;
  plateSrc: string;
  plateAlt: string;
  plateLabel: string;
  name: string;
  note: string;
  navi: string;
  sem: string;
  few?: string;
}

export interface VTBVersion {
  id: string;
  selectorLabel: string;
  kicker: string;
  title: string;
  lede: string;
  findingCards: { n: string; title: string; href: string }[];
  links: { label: string; href: string; emoji?: string }[];
  why: string;
  axes: { title: string; body: string }[];
  tableHeading: string;
  tableNote: string;
  tableFootnote: string[];
  rows: VTBTableRow[];
  method: string[];
  fig1: VTBFigure;
  resultsHeading: string;
  results: VTBResult[];
  choose?: { intro: string[]; rows: { priority: string; pick: string; note?: string }[] };
  limitsHeading: string;
  limits: string[];
  limitsNote?: string;
  explorerLede: string;
  explorerTowers: VTBExplorerTower[];
  defaultTower: string;
  changelog: { date: string; html: string }[];
}

const v1: VTBVersion = {
  id: "v1",
  selectorLabel: "v1",
  kicker: "Vision Tower Bench",
  title: "Choosing a vision tower for a text-only LLM",
  lede: "We probed six frozen vision towers across stages. No tower wins everywhere, and spatial tasks peak before the last layer. Projectors preserve spatial info, with the size of the gain varying by dataset.",
  findingCards: [
    { n: "Finding 1", title: "No Tower wins every capability", href: "#result-1" },
    {
      n: "Finding 2",
      title: "Spatial information often peaks before the final layer",
      href: "#result-2",
    },
    {
      n: "Finding 3",
      title: "Projector effects depend on the dataset",
      href: "#result-3",
    },
  ],
  links: [
    { label: "Paper", href: "#" },
    { label: "Repo", href: "https://github.com/immanuel-peter/vision-tower-bench" },
    { label: "Towers", href: "https://huggingface.co/collections/immanuelpeter/vision-heads", emoji: "🤗" },
  ],
  why: "Adding vision to a base LLM means choosing a tower, layer, and projector. These are choices full-model benchmarks like MMMU never isolate. We probe frozen features across stages, before any multimodal training, and publish Capability Profiles.",
  axes: [
    {
      title: "Recognition",
      body: "Can a probe identify the object, with plenty of labels and with almost none?",
    },
    {
      title: "Geometry",
      body: "Can it recover depth and surface orientation from a single image?",
    },
    {
      title: "Cross-view",
      body: "Can it find the same physical point again in a second photograph?",
    },
    {
      title: "Occlusion",
      body: "How much recognition survives when half the image is hidden?",
    },
  ],
  tableHeading: "Capability Profiles",
  tableNote:
    "Each column measures a different capability, so the results are not combined into an overall score. Some apparent differences are too small to distinguish on the current test set.",
  tableFootnote: [
    "Muse Glimmer and SigLIP2 are unresolved at full-label recognition. Estimated difference: +0.004, paired 95% interval: [−0.004, +0.012].",
    "↑ higher is better, ↓ lower is better.",
  ],
  rows: [
    {
      tower: "DINOv2",
      cells: [
        { value: "0.369" },
        { value: "0.908" },
        { value: "0.702", star: true },
        { value: "18.85", star: true },
        { value: "0.539", star: true },
        { value: "52%" },
      ],
    },
    {
      tower: "SigLIP2",
      cells: [
        { value: "0.656", star: true },
        { value: "0.917" },
        { value: "0.670" },
        { value: "23.90" },
        { value: "0.401" },
        { value: "49%" },
      ],
    },
    {
      tower: "Muse Glimmer",
      cells: [
        { value: "0.433" },
        { value: "0.921" },
        { value: "0.659" },
        { value: "24.30" },
        { value: "0.214" },
        { value: "52%" },
      ],
    },
    {
      tower: "Kimi K2.6",
      cells: [
        { value: "0.345" },
        { value: "0.886" },
        { value: "0.660" },
        { value: "25.51" },
        { value: "0.365" },
        { value: "28%" },
      ],
    },
    {
      tower: "Qwen3.8",
      cells: [
        { value: "0.245" },
        { value: "0.879" },
        { value: "0.674" },
        { value: "24.24" },
        { value: "0.378" },
        { value: "30%" },
      ],
    },
    {
      tower: "Kimi K3",
      cells: [
        { value: "0.219" },
        { value: "0.837" },
        { value: "0.655" },
        { value: "27.03" },
        { value: "0.333" },
        { value: "20%" },
      ],
    },
  ],
  method: [
    "Towers stay frozen. We tap eight Relative Depth points, plus merged and projected when present. Features cache once; only the readout trains. Recognition is a 1.6M attention pool on ImageNet-100, geometry is Probe3D decoders on DIODE, and correspondence is training-free matching.",
    "Heads are capacity matched with frozen PCA so wider stages don't get bigger heads; the unmatched arm runs as a check. Learning rate is picked per cell on validation, three seeds, with paired bootstrap intervals on headlines.",
  ],
  fig1: {
    src: POSTPLAN_ASSETS.fig1Protocol,
    alt: "Diagram of the bench tapping eight frozen tower stages at relative depths 0.125 to 1.000, feeding cached features to trained readouts for semantics, depth and normals, and correspondence, with optional merged and projected stages",
    label: "Figure 1",
    title: "How the bench taps a model",
  },
  resultsHeading: "Results",
  results: [
    {
      id: "result-1",
      kicker: "Finding 1",
      title: "No Tower wins every capability",
      body: "DINOv2 sweeps depth, normals and cross-view but sits third at recognition; Muse Glimmer leads recognition and sits last on correspondence. On the attention readout, SigLIP2 leads by 0.22 at 1% labels.",
      figure: {
        src: POSTPLAN_ASSETS.fig2LabelBudget,
        alt: "Label efficiency reorders the semantic ranking",
        label: "Figure 2",
        title: "Full-label accuracy is a poor selection criterion",
      },
    },
    {
      id: "result-2",
      kicker: "Finding 2",
      title: "Spatial information often peaks before the final layer",
      body: "Geometry falls before the last layer in 23 of 24 arms while recognition rises to it in 19 of 24. Only Qwen3.8 declines into the last layer on recognition, and only in unmatched arms.",
      figure: {
        src: POSTPLAN_ASSETS.fig3Peaks,
        alt: "Geometry peaks before semantics",
        label: "Figure 3",
        title: "Geometry peaks early",
      },
      separated: true,
    },
    {
      id: "result-3",
      kicker: "Finding 3",
      title: "Projector effects depend on the dataset",
      body: "On DIODE, all 16 projected-against-tower depth and normal comparisons favor the Projector, so it preserves spatial information. However, on KITTI driving scenes none resolve in its favor and two reverse. Qwen3.8 also reverses on ScanNet while gaining on NAVI.",
      figure: {
        src: POSTPLAN_ASSETS.fig4Forest,
        alt: "Projector advantage over the final Tower layer",
        label: "Figure 4",
        title: "The Projector helps on DIODE",
      },
      separated: true,
    },
  ],
  limitsHeading: "What v1 does not establish",
  limits: [
    "These are frozen-representation results, not evaluations of a working VLM.",
    "The full-token attention control was inconclusive, so cross-model attention rankings rest on pooled features.",
    "Geometry and robustness use small test sets, and cross-model geometry still mixes representation quality with native token geometry.",
  ],
  limitsNote:
    "The paper sets out every limitation in full, along with the controls that failed.",
  explorerLede: "Qualitative PCA of frozen patch tokens. Read structure, not color.",
  explorerTowers: [
    {
      key: "dinov2",
      buttonLabel: "DINOv2 — first on correspondence",
      plateSrc: POSTPLAN_ASSETS.plateDinov2,
      plateAlt: "DINOv2 tower PCA plate",
      plateLabel: "DINOv2 · tower · 32 x 32",
      name: "DINOv2 segments its subject",
      note: "The eagle separates as one solid region. First on all three correspondence sets, third on recognition.",
      navi: "0.539 · rank 1 of 6",
      sem: "0.9079 · rank 3 of 6",
    },
    {
      key: "muse_glimmer",
      buttonLabel: "Muse Glimmer — first on recognition",
      plateSrc: POSTPLAN_ASSETS.plateMuseGlimmer,
      plateAlt: "Muse Glimmer tower PCA plate",
      plateLabel: "Muse Glimmer · tower · 32 x 32",
      name: "Muse Glimmer carries no visible structure",
      note: "Near-uniform speckle, no recoverable subject. Last on all three correspondence sets.",
      navi: "0.214 · rank 6 of 6",
      sem: "0.9203 · rank 1 of 6",
    },
  ],
  defaultTower: "dinov2",
  changelog: [
    {
      date: "Sept 2026",
      html: "Vision Tower Bench v1 released, covering six Towers on geometry, semantic and correspondence.",
    },
    {
      date: "Sept 2026",
      html:
        'Vision Towers for Kimi K2.6, Kimi K3, Muse Glimmer and Qwen3.8 published on <a href="https://huggingface.co/collections/immanuelpeter/vision-heads" target="_blank" rel="noopener noreferrer">Hugging Face</a>.',
    },
  ],
};

const row = (tower: string, values: string[], stars: number[] = [], muted = false): VTBTableRow => ({
  tower,
  cells: values.map((value, i) => ({ value, star: stars.includes(i) })),
  ...(muted ? { muted } : {}),
});

const tones = { p: "pos", n: "neg", u: "unres" } as const;
const matrixRow = (name: string, cells: string) => ({
  name,
  cells: cells.split(" ").map((c) => ({
    value: c.slice(1),
    tone: tones[c[0] as keyof typeof tones],
  })),
});

const v2: VTBVersion = {
  id: "v2",
  selectorLabel: "v2",
  kicker: "Vision Tower Bench",
  title: "Choosing a vision tower for a text-only LLM",
  lede: "We probed eleven frozen vision towers across layers. No tower wins everywhere, spatial information often peaks before the final layer, and projectors can help or hurt.",
  findingCards: [
    { n: "Finding 1", title: "No tower wins every capability", href: "#result-1" },
    { n: "Finding 2", title: "Geometry peaks before the final layer", href: "#result-2" },
    { n: "Finding 3", title: "Projectors can help or hurt", href: "#result-3" },
  ],
  links: v1.links,
  why: "Adding vision to a base LLM means choosing a tower, layer, and projector. Full-model benchmarks do not isolate those choices, so we probe frozen features before multimodal training.",
  axes: [
    v1.axes[0],
    v1.axes[1],
    {
      title: "Cross-view",
      body: "Can it match points across views or object instances?",
    },
    v1.axes[3],
  ],
  tableHeading: "Capability Profiles",
  tableNote:
    "Each column measures a separate capability. Close values may be unresolved.",
  tableFootnote: [
    "Muse Glimmer, GLM 5.3 Flash, and SigLIP2 are unresolved at full labels.",
    "Depth and normals use the best matched tower layer. NAVI uses the final tower layer.",
    "↑ higher is better, ↓ lower is better.",
  ],
  rows: [
    row("DINOv2", ["0.369", "0.908", "0.702", "18.85", "0.539", "52%"], [2, 3, 4, 5]),
    row("SigLIP2", ["0.656", "0.917", "0.670", "23.90", "0.401", "49%"]),
    row("Muse Glimmer", ["0.433", "0.921", "0.659", "24.30", "0.214", "52%"], [1, 5]),
    row("GLM 5.3 Flash", ["0.675", "0.919", "0.643", "24.35", "0.382", "45%"], [0]),
    row("Nemotron Omni", ["0.523", "0.903", "0.641", "24.39", "0.419", "46%"]),
    row("Kimi K2.6", ["0.345", "0.886", "0.659", "25.51", "0.365", "28%"]),
    row("Qwen3.8", ["0.245", "0.879", "0.674", "24.24", "0.378", "30%"]),
    row("DeepSeek V4.1", ["0.245", "0.874", "0.654", "25.27", "0.392", "35%"]),
    row("Gemma 4", ["0.316", "0.874", "0.555", "27.25", "0.304", "30%"]),
    row("Kimi K3", ["0.219", "0.837", "0.655", "27.03", "0.333", "20%"]),
    row("MiniMax M3", ["0.048", "0.342", "0.542", "31.48", "0.235", "18%"], [], true),
  ],
  method: [
    "Towers stay frozen. We tap eight depths plus merged and projected stages. Features cache once; only the readouts train. Recognition uses ImageNet-100, geometry uses DIODE and KITTI, and correspondence uses NAVI, ScanNet and SPair.",
    "Heads are reduced to 512 dimensions with train-split PCA. Each cell selects a learning rate on validation and runs three seeds.",
  ],
  fig1: v1.fig1,
  resultsHeading: "Results",
  results: [
    {
      id: "result-1",
      kicker: "Finding 1",
      title: "No tower wins every capability",
      body: "DINOv2 leads the spatial columns. GLM 5.3 Flash leads with 1% labels. Muse Glimmer is nominally first with full labels, but the top three are unresolved.",
      figure: {
        src: POSTPLAN_ASSETS.v2Fig2LabelBudget,
        alt: "Recognition top-1 against labelled fraction for eleven towers; the curves cross between 1% and 100% and MiniMax M3 sits far below the rest",
        label: "Figure 2",
        title: "Recognition rankings change with label budget",
      },
    },
    {
      id: "result-2",
      kicker: "Finding 2",
      title: "Geometry peaks before the final layer",
      body: "Geometry peaks early in 43 of 44 arms. Recognition reaches the final layer in 17 of 22 attention arms; MiniMax M3 is the clearest exception.",
      figure: {
        src: POSTPLAN_ASSETS.v2Fig3Peaks,
        alt: "Two panels: recognition top-1 rising with relative depth for eleven towers, and DIODE depth d1 peaking mid-network with stars marking each tower's peak",
        label: "Figure 3",
        title: "Geometry peaks early",
        caption: "Stars mark each tower's depth peak in the matched arm.",
      },
      separated: true,
    },
    {
      id: "result-3",
      kicker: "Finding 3",
      title: "Projectors can help or hurt",
      body: "On DIODE, 25 of 36 comparisons favor the Projector, seven favor the Tower, and four are unresolved. Results also reverse across KITTI and correspondence.",
      matrix: {
        label: "Figure 4",
        title: "Projector advantage over the final tower layer",
        caption: [
          "Positive favors the Projector.",
          "Normals report error removed.",
          "<i>M</i> = capacity-matched to 512 dimensions.",
          "<i>R</i> = raw token width.",
        ],
        groups: [{ label: "DIODE", span: 4 }],
        columns: ["Depth (M)", "Depth (R)", "Normals (M)", "Normals (R)", "KITTI", "NAVI", "ScanNet", "SPair"],
        rows: [
          matrixRow("Muse Glimmer", "p+.026 p+.093 p+0.79° p+2.89° n−.004 p+.106 p+.032 p+.133"),
          matrixRow("Kimi K2.6", "p+.017 u+.020 p+2.20° p+3.11° n−.005 p+.057 p+.008 p+.115"),
          matrixRow("Kimi K3", "p+.078 p+.027 p+2.50° p+2.83° u+.001 p+.059 p+.021 n−.014"),
          matrixRow("Qwen3.8", "p+.058 p+.160 p+4.31° p+4.44° u−.002 p+.019 n−.019 p+.022"),
          matrixRow("Gemma 4", "p+.101 p+.056 p+2.72° p+2.31° p+.026 p+.042 n−.002 p+.012"),
          matrixRow("GLM 5.3 Flash", "p+.038 n−.072 p+0.97° u+0.10° u−.002 p+.037 n−.003 p+.015"),
          matrixRow("DeepSeek V4.1", "p+.080 n−.026 p+3.33° u−0.09° n−.009 p+.012 n−.033 n−.023"),
          matrixRow("Nemotron Omni", "u−.009 n−.050 p+0.37° n−0.47° n−.011 u+.002 n−.021 n−.011"),
          matrixRow("MiniMax M3", "n−.094 n−.116 n−3.15° p+0.50° n−.098 n−.009 n−.025 n−.013"),
        ],
        legend: {
          pos: "Projector better, interval excludes zero",
          neg: "Tower better, interval excludes zero",
          unres: "Unresolved",
        },
      },
      separated: true,
    },
  ],
  choose: {
    intro: [
      "Pick the tower first, then the layer, then the projector. If there is no dominant requirement, start with <b>SigLIP2</b>. It is strong on many tasks, with no weak axis. Regardless, a base LLM will need a projector.",
      "Geometry peaks before the final layer in 43 of 44 arms, so tap an intermediate layer for spatial work and use Figure 3 to place it. The final layer is reasonable for recognition, except on MiniMax M3 and Qwen3.8.",
    ],
    rows: [
      { priority: "Geometry or point correspondence", pick: "DINOv2", note: "Tapped at 0.75 to 0.875 relative depth." },
      { priority: "Recognition with few labels", pick: "GLM 5.3 Flash, SigLIP2", note: "No cross-model bootstrap, so test both." },
      { priority: "Recognition with abundant labels", pick: "Muse Glimmer, GLM 5.3 Flash, SigLIP2", note: "Unresolved, so choose accordingly." },
      { priority: "Reusing a native projector", pick: "Muse Glimmer, Gemma 4", note: "Shortlist, then test on the target domain." },
      { priority: "Fully fine-tuning the tower", pick: "", note: "Use the results to pick candidates." },
    ],
  },
  limitsHeading: "What v2 does not establish",
  limits: [
    "These are frozen-representation results, not evaluations of a working VLM.",
    "MiniMax M3 rises to 0.40 with full-grid tokens but remains last.",
    "Near-ties, attention pooling, and the small geometry test sets remain unresolved.",
  ],
  explorerLede:
    "Qualitative PCA of frozen patch tokens. Visible structure is not a benchmark score.",
  explorerTowers: [
    {
      key: "dinov2",
      buttonLabel: "DINOv2 — spatial leader",
      plateSrc: POSTPLAN_ASSETS.plateDinov2,
      plateAlt: "DINOv2 tower PCA plate",
      plateLabel: "DINOv2 · tower · 32 x 32",
      name: "DINOv2 segments its subject",
      note: "The eagle separates as one solid region. First on all three correspondence sets, fourth on full-label recognition.",
      navi: "0.539 · rank 1 of 11",
      sem: "0.908 · rank 4 of 11",
      few: "0.369 · rank 5 of 11",
    },
    {
      key: "minimax_m3",
      buttonLabel: "MiniMax M3 — clear silhouette",
      plateSrc: POSTPLAN_ASSETS.plateMinimaxM3,
      plateAlt: "MiniMax M3 tower PCA plate",
      plateLabel: "MiniMax M3 · tower · 32 x 32",
      name: "MiniMax M3 shows a clear silhouette",
      note: "Its low-rank features show a sharp silhouette but weak class information.",
      navi: "0.235 · rank 10 of 11",
      sem: "0.342 · rank 11 of 11",
      few: "0.048 · rank 11 of 11",
    },
    {
      key: "glm_5_3_flash",
      buttonLabel: "GLM 5.3 Flash — 1% leader",
      plateSrc: POSTPLAN_ASSETS.plateGlm53Flash,
      plateAlt: "GLM 5.3 Flash tower PCA plate",
      plateLabel: "GLM 5.3 Flash · tower · 32 x 32",
      name: "GLM 5.3 Flash appears mottled",
      note: "It still leads at 1% labels and on ScanNet.",
      navi: "0.382 · rank 5 of 11",
      sem: "0.919 · rank 2 of 11",
      few: "0.675 · rank 1 of 11",
    },
    {
      key: "muse_glimmer",
      buttonLabel: "Muse Glimmer — full-label leader",
      plateSrc: POSTPLAN_ASSETS.plateMuseGlimmer,
      plateAlt: "Muse Glimmer tower PCA plate",
      plateLabel: "Muse Glimmer · tower · 32 x 32",
      name: "Muse Glimmer carries no visible structure",
      note: "Near-uniform speckle. It leads full-label recognition and trails correspondence.",
      navi: "0.214 · rank 11 of 11",
      sem: "0.921 · rank 1 of 11",
      few: "0.433 · rank 4 of 11",
    },
  ],
  defaultTower: "dinov2",
  changelog: [
    {
      date: "Sept 2026",
      html:
        'Vision Towers for Gemma 4, MiniMax M3 and GLM 5.3 Flash published on <a href="https://huggingface.co/collections/immanuelpeter/vision-heads" target="_blank" rel="noopener noreferrer">Hugging Face</a>.',
    },
    {
      date: "Sept 2026",
      html:
        'Vision Towers for Deepseek V4.1 Flash and Nemotron 3 Nano Omni published on <a href="https://huggingface.co/collections/immanuelpeter/vision-heads" target="_blank" rel="noopener noreferrer">Hugging Face</a>.',
    },
    {
      date: "Sept 2026",
      html: "Vision Tower Bench v2 adds five Towers and expands the correspondence and robustness results.",
    },
    ...v1.changelog,
  ],
};

const v21Tower = (key: string, changes: Partial<VTBExplorerTower>): VTBExplorerTower => ({
  ...v2.explorerTowers.find((t) => t.key === key)!,
  ...changes,
});

const v21: VTBVersion = {
  ...v2,
  id: "v2.1",
  selectorLabel: "v2.1",
  tableFootnote: [
    v2.tableFootnote[0],
    "Muse Glimmer and GLM 5.3 Flash are 2 points apart on 1% labels.",
    ...v2.tableFootnote.slice(1),
  ],
  rows: [
    row("DINOv2", ["0.377", "0.908", "0.702", "18.85", "0.539", "52%"], [2, 3, 4, 5]),
    row("SigLIP2", ["0.656", "0.917", "0.670", "23.90", "0.401", "49%"]),
    row("Muse Glimmer", ["0.703", "0.921", "0.659", "24.30", "0.214", "52%"], [0, 1, 5]),
    row("GLM 5.3 Flash", ["0.683", "0.919", "0.643", "24.35", "0.382", "45%"]),
    row("Nemotron Omni", ["0.544", "0.903", "0.641", "24.39", "0.419", "46%"]),
    row("Kimi K2.6", ["0.388", "0.886", "0.659", "25.51", "0.365", "28%"]),
    row("Qwen3.8", ["0.463", "0.879", "0.674", "24.24", "0.378", "30%"]),
    row("DeepSeek V4.1", ["0.369", "0.874", "0.654", "25.27", "0.392", "35%"]),
    row("Gemma 4", ["0.329", "0.874", "0.555", "27.25", "0.304", "30%"]),
    row("Kimi K3", ["0.228", "0.837", "0.655", "27.03", "0.333", "20%"]),
    row("MiniMax M3", ["0.052", "0.342", "0.542", "31.48", "0.235", "18%"], [], true),
  ],
  method: [
    v2.method[0],
    `${v2.method[1]} Label-budget readouts standardize each channel on the training split first, because a few towers carry very large channels that dominate the PCA.`,
  ],
  results: [
    {
      ...v2.results[0],
      body: "DINOv2 leads the spatial columns. Muse Glimmer narrowly leads with 1% labels, ahead of GLM 5.3 Flash, and is nominally first with full labels, though the top three are unresolved there.",
      figure: {
        ...v2.results[0].figure!,
        src: POSTPLAN_ASSETS.v21Fig2LabelBudget,
        alt: "Recognition top-1 against labelled fraction for eleven towers, channels standardized before PCA; the spread is widest at 1% and narrows by 20%, with MiniMax M3 far below",
      },
    },
    ...v2.results.slice(1),
  ],
  choose: {
    ...v2.choose!,
    rows: v2.choose!.rows.map((r) =>
      r.priority === "Recognition with few labels"
        ? {
            ...r,
            pick: "Muse Glimmer, GLM 5.3 Flash, SigLIP2",
            note: "Within 5 points at 1% labels, so test all three.",
          }
        : r,
    ),
  },
  limitsHeading: "What v2.1 does not establish",
  explorerTowers: [
    v21Tower("dinov2", { few: "0.377 · rank 7 of 11" }),
    v21Tower("minimax_m3", { few: "0.052 · rank 11 of 11" }),
    v21Tower("glm_5_3_flash", {
      buttonLabel: "GLM 5.3 Flash — ScanNet leader",
      note: "It is second at 1% labels and leads on ScanNet.",
      few: "0.683 · rank 2 of 11",
    }),
    v21Tower("muse_glimmer", {
      buttonLabel: "Muse Glimmer — recognition leader",
      note: "Near-uniform speckle. It leads recognition at both label budgets and trails correspondence.",
      few: "0.703 · rank 1 of 11",
    }),
  ],
  changelog: [
    {
      date: "Oct 2026",
      html:
        'Vision Tower Bench v2.1 reruns low-label recognition with channels standardized before PCA.',
    },
    ...v2.changelog,
  ],
};

const v3: VTBVersion = {
  ...v21,
  id: "v3",
  selectorLabel: "v3",
  lede: "We probed sixteen frozen vision towers across layers. Most towers lose geometry by their final layer, projectors mostly recover that loss rather than add to it, and few-label recognition separates towers that full labels cannot.",
  findingCards: [
    { n: "Finding 1", title: "Geometry fades by the final layer", href: "#result-1" },
    { n: "Finding 2", title: "Projectors repair the final layer, not the best one", href: "#result-2" },
    { n: "Finding 3", title: "Few labels separate towers that full labels cannot", href: "#result-3" },
  ],
  tableFootnote: [
    "Recognition standardizes channels before PCA. GLM 5.3 Flash, Muse Glimmer, SigLIP2 and DINOv3 sit within 0.004 at full labels; treat them as tied.",
    "Depth and normals use the best matched tower layer. NAVI uses the final tower layer.",
    "Nemotron 3.5 Bolt ships without its tower stage, so recognition reads its merged stage.",
    "One outlier channel dominates MiMo V2.6's final tower layer, which leaves its occlusion readout at chance.",
    "↑ higher is better, ↓ lower is better.",
  ],
  rows: [
    row("DINOv3", ["0.530", "0.915", "0.768", "19.08", "0.541", "40%"], [2, 4]),
    row("DINOv2", ["0.377", "0.908", "0.702", "18.85", "0.539", "52%"], [3, 5]),
    row("SigLIP2", ["0.656", "0.917", "0.670", "23.90", "0.401", "49%"]),
    row("Muse Glimmer", ["0.703", "0.918", "0.659", "24.30", "0.214", "52%"], [0]),
    row("GLM 5.3 Flash", ["0.683", "0.919", "0.643", "24.35", "0.382", "45%"], [1]),
    row("Nemotron 3.5 Super", ["0.480", "0.902", "0.690", "23.06", "0.502", "36%"]),
    row("Nemotron 3 Omni", ["0.544", "0.905", "0.641", "24.39", "0.419", "46%"]),
    row("Nemotron 3.5 Bolt", ["0.484", "0.895", "—", "—", "—", "—"]),
    row("Qwen3.8", ["0.463", "0.878", "0.674", "24.24", "0.378", "30%"]),
    row("Kimi K2.6", ["0.388", "0.888", "0.660", "25.51", "0.365", "28%"]),
    row("DeepSeek V4.1", ["0.369", "0.877", "0.654", "25.27", "0.392", "35%"]),
    row("Gemma 4", ["0.329", "0.876", "0.555", "27.25", "0.304", "30%"]),
    row("Kimi K3", ["0.228", "0.852", "0.655", "27.03", "0.333", "20%"]),
    row("MiMo V2.6 Pro", ["0.240", "0.825", "0.648", "25.53", "0.363", "—"]),
    row("MiMo V2.6 Flash", ["0.239", "0.830", "0.653", "25.55", "0.367", "—"]),
    row("MiniMax M3", ["0.052", "0.324", "0.543", "31.48", "0.235", "18%"], [], true),
  ],
  method: [
    v2.method[0],
    "Heads are reduced to 512 dimensions with train-split PCA, and recognition standardizes channels first. Each cell selects a learning rate on validation and runs three seeds.",
  ],
  results: [
    {
      id: "result-1",
      kicker: "Finding 1",
      title: "Geometry fades by the final layer",
      body: "Geometry peaks before the final layer in 56 of 60 arms, but DINO and RADIO towers barely fade. DINOv3 and Nemotron 3.5 Super lose no depth at their final layer, and DINOv2, Nemotron 3 Omni and GLM 5.3 Flash lose under 0.03 d1. Qwen3.8, Muse Glimmer, Kimi K3 and DeepSeek V4.1 lose more than 0.10.",
      figure: {
        src: POSTPLAN_ASSETS.v3Fig2Peaks,
        alt: "DIODE depth d1 across relative depth for fifteen towers, with stars marking each tower's depth peak",
        label: "Figure 2",
        title: "Geometry peaks early",
        caption: "Stars mark each tower's depth peak in the matched arm.",
        notes: ["The original six towers’ matched sweeps used unseeded PCA."],
      },
    },
    {
      id: "result-2",
      kicker: "Finding 2",
      title: "Projectors repair the final layer, not the best one",
      body: "Against the final tower layer, the projector wins 30 of 48 DIODE comparisons. Against the best intermediate layer, it is ahead on depth only for GLM 5.3 Flash and Gemma 4. Most of the projector's gain recovers what the final layer lost.",
      figure: {
        src: POSTPLAN_ASSETS.v3Fig3TowerVsProjector,
        alt: "Best tower layer, final tower layer and projector output on DIODE depth and normals for twelve towers with projectors",
        label: "Figure 3",
        title: "The best tower layer beats the projector",
        caption: "The best layer is chosen on test scores, so the gap is descriptive.",
      },
      matrix: {
        ...v2.results[2].matrix!,
        caption: [
          ...v2.results[2].matrix!.caption
        ],
        rows: [
          ...v2.results[2].matrix!.rows.map((r) =>
            r.name === "Nemotron Omni" ? { ...r, name: "Nemotron 3 Omni" } : r,
          ),
          matrixRow("Nemotron 3.5 Super", "n−.057 n−.151 n−1.55° n−1.60° n−.016 n−.056 n−.067 n−.131"),
          matrixRow("MiMo V2.6 Pro", "p+.097 n−.364 p+6.73° u−0.29° p+.018 p+.008 n−.017 p+.027"),
          matrixRow("MiMo V2.6 Flash", "p+.173 n−.063 p+8.90° p+0.48° p+.033 p+.029 n−.010 p+.019"),
        ],
      },
      separated: true,
    },
    {
      id: "result-3",
      kicker: "Finding 3",
      title: "Few labels separate towers that full labels cannot",
      body: "With full labels, 12 of 16 towers sit between 0.876 and 0.919. With 1% labels they spread from 0.05 to 0.70, led by Muse Glimmer, GLM 5.3 Flash and SigLIP2. Standardizing channels before PCA lifted Muse Glimmer from 0.43 to 0.70 and MiMo V2.6 from chance to 0.24.",
      figure: {
        src: POSTPLAN_ASSETS.v3Fig5LabelBudget,
        alt: "Recognition top-1 against labelled fraction for sixteen towers, channels standardized before PCA",
        label: "Figure 5",
        title: "Recognition rankings change with label budget",
        caption: "Channels are standardized before PCA.",
      },
      separated: true,
    },
  ],
  choose: {
    intro: [
      "Pick the tower first, then the layer, then the projector. With no dominant requirement, start with <b>SigLIP2</b>. It is top three on recognition at both label budgets, with no weak axis.",
      "For spatial work, tap an intermediate layer and use Figure 2 to place it. The final layer is safe for DINOv3, DINOv2 and the Nemotron towers.",
    ],
    rows: [
      { priority: "Depth or ScanNet correspondence", pick: "DINOv3", note: "Its final layer is its depth peak." },
      { priority: "Normals or NAVI correspondence", pick: "DINOv2, DINOv3" },
      { priority: "Spatial work inside an existing VLM", pick: "Nemotron 3.5 Super" },
      { priority: "Recognition with few labels", pick: "Muse Glimmer, GLM 5.3 Flash, SigLIP2", note: "Standardize channels first." },
      { priority: "Recognition with abundant labels", pick: "GLM 5.3 Flash, Muse Glimmer, SigLIP2, DINOv3" },
      { priority: "Robustness to occlusion", pick: "DINOv2, Muse Glimmer, SigLIP2" },
    ],
  },
  limitsHeading: "What v3 does not establish",
  limits: [
    v2.limits[0],
    "Best layers are picked on test scores, so Figures 2 and 3 are descriptive.",
    "MiMo V2.6's final tower layer is dominated by one channel, which distorts its final-layer cells and projector comparisons.",
    "Nemotron 3.5 Bolt ships without a tower stage, and Nemotron 3.5 Super's tower cells precede its final LayerNorm.",
    v2.limits[2],
  ],
  explorerTowers: [
    {
      key: "dinov3",
      buttonLabel: "DINOv3 — spatial leader",
      plateSrc: POSTPLAN_ASSETS.plateDinov3,
      plateAlt: "DINOv3 tower PCA plate",
      plateLabel: "DINOv3 · tower · 28 x 28",
      name: "DINOv3 traces the subject smoothly",
      note: "The eagle reads as one region with a soft gradient. First on depth, NAVI and ScanNet, and its final layer is its depth peak.",
      navi: "0.541 · rank 1 of 15",
      sem: "0.915 · rank 4 of 16",
      few: "0.530 · rank 5 of 16",
    },
    {
      ...v2.explorerTowers[0],
      buttonLabel: "DINOv2 — normals and occlusion",
      note: "The eagle separates as one solid region. Lowest normal error, and it keeps half its accuracy at 50% occlusion.",
      navi: "0.539 · rank 2 of 15",
      sem: "0.908 · rank 5 of 16",
      few: "0.377 · rank 10 of 16",
    },
    {
      key: "nemotron_3_5_super",
      buttonLabel: "Nemotron 3.5 Super — best VLM tower",
      plateSrc: POSTPLAN_ASSETS.plateNemotron35Super,
      plateAlt: "Nemotron 3.5 Super tower PCA plate",
      plateLabel: "Nemotron 3.5 Super · tower · 28 x 28",
      name: "Nemotron 3.5 Super looks mottled",
      note: "Little visible structure, yet it is the strongest multimodal tower on depth, NAVI and ScanNet.",
      navi: "0.502 · rank 3 of 15",
      sem: "0.902 · rank 7 of 16",
      few: "0.480 · rank 7 of 16",
    },
    {
      ...v2.explorerTowers.find((t) => t.key === "muse_glimmer")!,
      buttonLabel: "Muse Glimmer — few-label leader",
      note: "Near-uniform speckle. It leads 1% recognition and trails every correspondence set.",
      navi: "0.214 · rank 15 of 15",
      sem: "0.918 · rank 2 of 16",
      few: "0.703 · rank 1 of 16",
    },
  ],
  defaultTower: "dinov3",
  changelog: [
    {
      date: "Oct 2026",
      html: "Vision Tower Bench v3 adds five new Towers.",
    },
    {
      date: "Oct 2026",
      html:
        'Vision Towers for MiMo V2.6 Pro and MiMo V2.6 Flash published on <a href="https://huggingface.co/collections/immanuelpeter/vision-heads" target="_blank" rel="noopener noreferrer">Hugging Face</a>.',
    },
    {
      date: "Oct 2026",
      html:
        'Vision Towers for Nemotron 3.5 Super and Nemotron 3.5 Bolt published on <a href="https://huggingface.co/collections/immanuelpeter/vision-heads" target="_blank" rel="noopener noreferrer">Hugging Face</a>.',
    },
    ...v21.changelog,
  ],
};

const v3Tower = (key: string, changes: Partial<VTBExplorerTower>): VTBExplorerTower => ({
  ...v3.explorerTowers.find((t) => t.key === key)!,
  ...changes,
});

const v4: VTBVersion = {
  ...v3,
  id: "v4",
  selectorLabel: "v4",
  lede: "We probed twenty-two frozen vision towers across layers. The final layer is rarely the best place to read a tower taken from a VLM, no tower leads both recognition and spatial tasks, and a tower's family predicts its profile better than its variant does.",
  findingCards: [
    { n: "Finding 1", title: "The final layer is the wrong place to read a VLM tower", href: "#result-1" },
    { n: "Finding 2", title: "No tower leads both recognition and spatial tasks", href: "#result-2" },
    { n: "Finding 3", title: "Family sets the profile, but variants barely move it", href: "#result-3" },
  ],
  tableFootnote: [
    ...v3.tableFootnote.slice(0, 3),
    "MiMo V2.6, Mistral Large 4 and Qwen3.8 Flash-Next have no occlusion entry because outlier channels dominate the final tower layer.",
    ...v3.tableFootnote.slice(4),
  ],
  rows: [
    row("DINOv3", ["0.530", "0.915", "0.768", "19.08", "0.541", "40%"], [2, 4]),
    row("DINOv2", ["0.377", "0.908", "0.702", "18.85", "0.539", "52%"], [3, 5]),
    row("SigLIP2", ["0.656", "0.917", "0.670", "23.90", "0.401", "49%"]),
    row("PE-Lang L", ["0.400", "0.888", "0.698", "26.01", "0.414", "27%"]),
    row("Inkling 2 Small", ["0.403", "0.901", "0.687", "24.28", "0.434", "25%"]),
    row("Muse Glimmer", ["0.703", "0.918", "0.659", "24.30", "0.214", "52%"], [0]),
    row("GLM 5.3 Flash", ["0.683", "0.919", "0.643", "24.35", "0.382", "45%"], [1]),
    row("Nemotron 3.5 Super", ["0.480", "0.902", "0.690", "23.06", "0.502", "36%"]),
    row("Nemotron 3 Omni", ["0.544", "0.905", "0.641", "24.39", "0.419", "46%"]),
    row("Nemotron 3.5 Bolt", ["0.484", "0.895", "—", "—", "—", "—"]),
    row("Qwen3.8", ["0.463", "0.878", "0.674", "24.24", "0.378", "30%"]),
    row("Qwen3.8 Flash-Next", ["0.448", "0.891", "0.662", "24.50", "0.392", "—"]),
    row("DeepSeek V4.1", ["0.369", "0.877", "0.654", "25.27", "0.392", "35%"]),
    row("Kimi K2.6", ["0.388", "0.888", "0.659", "25.51", "0.365", "28%"]),
    row("Kimi K3", ["0.228", "0.852", "0.655", "27.03", "0.333", "20%"]),
    row("Kimi K3.1 Pro", ["0.234", "0.851", "0.652", "26.38", "0.346", "22%"]),
    row("Gemma 4", ["0.329", "0.876", "0.555", "27.25", "0.304", "30%"]),
    row("Mistral Large 4", ["0.342", "0.871", "0.656", "25.54", "0.175", "—"]),
    row("MiMo V2.6 Pro", ["0.240", "0.825", "0.648", "25.53", "0.363", "—"]),
    row("MiMo V2.6 Flash", ["0.239", "0.830", "0.652", "25.55", "0.367", "—"]),
    row("MiniMax M3", ["0.087", "0.575", "0.601", "28.42", "0.231", "13%"]),
    row("MiniMax M3.1 Flash", ["0.083", "0.583", "0.585", "28.50", "0.227", "18%"]),
  ],
  results: [
    {
      id: "result-1",
      kicker: "Finding 1",
      title: "The final layer is the wrong place to read a VLM tower",
      body: "Almost every tower reads depth and normals best from a middle layer. The four standalone encoders lose little by their final layer. Towers taken from VLMs often lose a lot. About half give up more than 0.10 d1 by the end, and Mistral Large 4 and Qwen3.8 Flash-Next give up most of their depth signal.",
      blocks: [
        {
          figure: {
            src: POSTPLAN_ASSETS.v4Fig2Peaks,
            alt: "DIODE depth d1 across relative depth for 21 towers, with stars marking each tower's depth peak",
            label: "Figure 2",
            title: "Depth peaks before the final layer",
            caption: "Stars mark each tower's depth peak in the matched arm.",
          },
        },
        { text: "Projectors give most of that loss back, but rarely more. For most VLM towers the projector reads depth better than the final tower layer. Only for GLM 5.3 Flash and Gemma 4 does it beat the tower's best layer, and it never does on normals." },
        {
          figure: {
            src: POSTPLAN_ASSETS.v4Fig3TowerVsProjector,
            alt: "Final tower layer, best tower layer and projector output on DIODE depth and normal error for 21 towers",
            label: "Figure 3",
            title: "The best tower layer beats the projector",
            caption: "Right is better in both panels. The normal-error axis is reversed.",
            notes: ["The four encoders above the line have no projector."],
            wide: true,
          },
        },
        { text: "The gain depends on the task. The projector usually wins on DIODE and NAVI. ScanNet reverses, with most towers matching points better before the projector." },
        {
          matrix: {
            ...v3.results[1].matrix!,
            rows: [
              matrixRow("Muse Glimmer", "p+.026 p+.093 p+0.79° p+2.89° n−.004 p+.106 p+.032 p+.133"),
              matrixRow("GLM 5.3 Flash", "p+.038 n−.072 p+0.97° u+0.10° u−.002 p+.037 n−.003 p+.015"),
              matrixRow("Gemma 4", "p+.101 p+.056 p+2.72° p+2.31° p+.026 p+.042 n−.001 p+.012"),
              matrixRow("DeepSeek V4.1", "p+.080 n−.026 p+3.33° u−0.09° n−.009 p+.012 n−.033 n−.023"),
              matrixRow("Kimi K2.6", "p+.017 u+.020 p+2.20° p+3.11° n−.005 p+.057 p+.008 p+.115"),
              matrixRow("Kimi K3", "p+.078 p+.027 p+2.50° p+2.83° u+.001 p+.059 p+.021 n−.014"),
              matrixRow("Kimi K3.1 Pro", "p+.079 p+.016 p+2.65° p+2.91° p+.004 p+.056 p+.022 n−.008"),
              matrixRow("Qwen3.8", "p+.058 p+.160 p+4.31° p+4.44° u−.002 p+.019 n−.019 p+.022"),
              matrixRow("Qwen3.8 Flash-Next", "p+.368 p+.358 p+17.19° p+17.85° p+.019 p+.020 n−.022 p+.058"),
              matrixRow("Nemotron 3 Omni", "u−.009 n−.050 p+0.37° n−0.47° n−.011 u+.002 n−.021 n−.011"),
              matrixRow("Nemotron 3.5 Super", "n−.057 n−.151 n−1.55° n−1.60° n−.016 n−.056 n−.067 n−.131"),
              matrixRow("Inkling 2 Small", "u−.007 p+.018 p+0.40° p+3.76° n−.007 p+.016 n−.021 n−.016"),
              matrixRow("Mistral Large 4", "p+.295 p+.097 p+11.67° p+5.68° p+.045 p+.151 p+.012 p+.088"),
              matrixRow("MiMo V2.6 Pro", "p+.097 n−.364 p+6.73° u−0.29° p+.018 p+.008 n−.017 p+.027"),
              matrixRow("MiMo V2.6 Flash", "p+.173 n−.063 p+8.90° p+0.48° p+.033 p+.029 n−.010 p+.019"),
              matrixRow("MiniMax M3", "n−.102 n−.082 n−3.53° u+0.22° n−.117 u−.004 n−.024 u−.002"),
              matrixRow("MiniMax M3.1 Flash", "n−.078 n−.207 n−2.40° u+0.28° n−.068 p+.006 n−.014 p+.008"),
            ],
          },
        },
        { text: "Recognition has the same problem, with a cheaper fix. Read as released, the final layer of seven VLM towers scores well below what it scores once each channel is standardized, and four of them sit near chance. The information is there, but channel scale hides it from the probe. Standalone encoders score the same either way." },
        {
          figure: {
            src: POSTPLAN_ASSETS.v4Fig5Standardize,
            alt: "Recognition top-1 at 1% labels for 22 towers, as released and after standardizing channels",
            label: "Figure 5",
            title: "Standardizing channels rescues seven final layers",
            caption: "Recognition top-1 at 1% labels, before and after standardizing channels ahead of PCA.",
            notes: ["Labels show shifts above 0.10."],
          },
        },
      ],
    },
    {
      id: "result-2",
      kicker: "Finding 2",
      title: "No tower leads both recognition and spatial tasks",
      body: "Recognition and correspondence are separate skills. A tower's rank on one recognition readout predicts its rank on another, and the same holds among correspondence sets, but rank on one side only loosely predicts rank on the other. Muse Glimmer leads few-label recognition and is second to last on NAVI. DINOv2 is second on NAVI and in the bottom half on few-label recognition. DINOv3 comes closest to having both, first on NAVI and fifth at 1% labels.",
      blocks: [
        {
          figure: {
            src: POSTPLAN_ASSETS.v4Fig6Scatter,
            alt: "Scatter of 21 towers: recognition top-1 at 1% labels against NAVI recall at 2 cm",
            label: "Figure 6",
            title: "Recognition and correspondence do not move together",
            caption: "Blue marks the four standalone encoders.",
            notes: ["NAVI reads the final tower layer.", "Recognition standardizes channels."],
          },
        },
        { text: "With full labels most towers finish within 0.05 of the leader. At 1% labels they spread from 0.08 to 0.70, which is why the scatter uses that readout." },
        {
          figure: {
            src: POSTPLAN_ASSETS.v4Fig7LabelBudget,
            alt: "Recognition top-1 against labelled fraction for 22 towers, channels standardized before PCA",
            label: "Figure 7",
            title: "Recognition rankings change with label budget",
            caption: "Channels are standardized before PCA.",
          },
        },
      ],
      separated: true,
    },
    {
      id: "result-3",
      kicker: "Finding 3",
      title: "Family sets the profile, but variants barely move it",
      body: "A tower's family tells you most of its profile. Variants within one generation land almost on top of each other on every axis. A new generation is where the profile moves, and not always up. DINOv3 improves on DINOv2 at few-label recognition, Nemotron 3.5 Super improves on Nemotron 3 Omni on NAVI, and Kimi K3 falls behind Kimi K2.6 at few-label recognition.",
      figure: {
        src: POSTPLAN_ASSETS.v4Fig8Siblings,
        alt: "Seven probe scores for eight sibling tower pairs, three across generations and five within one",
        label: "Figure 8",
        title: "Variants overlap but generations move",
        caption: "Hollow marks the first tower in each row, filled the second. Grey dots are every other tower.",
        notes: [
          "Each panel has its own scale; right is better in all seven.",
          "Depth and normals read the best tower layer. Correspondence reads the final one.",
        ],
        wide: true,
      },
      separated: true,
    },
  ],
  limitsHeading: "What v4 does not establish",
  limits: [
    v3.limits[0],
    v3.limits[1],
    "Outlier channels dominate the final tower layer of MiMo V2.6 Pro, MiMo V2.6 Flash, Mistral Large 4, and Qwen3.8 Flash-Next.",
    v3.limits[3],
    "MiniMax M3 was rerun with each image encoded independently, which lifts its full-label recognition from 0.324 to 0.575.",
    v3.limits[4],
  ],
  explorerTowers: [
    v3Tower("dinov3", { navi: "0.541 · rank 1 of 21", sem: "0.915 · rank 4 of 22", few: "0.530 · rank 5 of 22" }),
    v3Tower("dinov2", { navi: "0.539 · rank 2 of 21", sem: "0.908 · rank 5 of 22", few: "0.377 · rank 13 of 22" }),
    v3Tower("nemotron_3_5_super", { navi: "0.502 · rank 3 of 21", sem: "0.902 · rank 7 of 22", few: "0.480 · rank 7 of 22" }),
    v3Tower("muse_glimmer", {
      note: "Near-uniform speckle. It leads 1% recognition and sits in the bottom three on every correspondence set.",
      navi: "0.214 · rank 20 of 21",
      sem: "0.918 · rank 2 of 22",
      few: "0.703 · rank 1 of 22",
    }),
  ],
  changelog: [
    { date: "Nov 2026", html: "Vision Tower Bench v4 adds six Towers and reruns MiniMax M3." },
    {
      date: "Nov 2026",
      html:
        'Vision Towers for Inkling 2 Small published on <a href="https://huggingface.co/collections/immanuelpeter/vision-heads" target="_blank" rel="noopener noreferrer">Hugging Face</a>.',
    },
    {
      date: "Nov 2026",
      html:
        'Vision Towers for Mistral Large 4 and Qwen3.8 Flash-Next published on <a href="https://huggingface.co/collections/immanuelpeter/vision-heads" target="_blank" rel="noopener noreferrer">Hugging Face</a>.',
    },
    {
      date: "Nov 2026",
      html:
        'Vision Towers for Kimi K3.1 Pro and MiniMax M3.1 Flash published on <a href="https://huggingface.co/collections/immanuelpeter/vision-heads" target="_blank" rel="noopener noreferrer">Hugging Face</a>.',
    },
    ...v3.changelog,
  ],
};

const v4Tower = (key: string, changes: Partial<VTBExplorerTower>): VTBExplorerTower => ({
  ...v4.explorerTowers.find((t) => t.key === key)!,
  ...changes,
});

const hfLink = (href: string) =>
  `<a href="${href}" target="_blank" rel="noopener noreferrer">Hugging Face</a>`;
const HF_COLLECTION = hfLink("https://huggingface.co/collections/immanuelpeter/vision-heads");

const v41: VTBVersion = {
  ...v4,
  id: "v4.1",
  selectorLabel: "v4.1",
  lede: "We probed twenty-five frozen vision towers across layers. The final layer is rarely the best place to read a tower taken from a VLM, no tower leads both recognition and spatial tasks, and a tower's family tells you much of its profile.",
  findingCards: [
    v4.findingCards[0],
    v4.findingCards[1],
    { n: "Finding 3", title: "Family sets the profile, but the task picks the sibling.", href: "#result-3" },
  ],
  rows: [
    row("DINOv3", ["0.530", "0.915", "0.768", "19.08", "0.541", "40%"], [2, 4]),
    row("DINOv2", ["0.377", "0.908", "0.702", "18.85", "0.539", "52%"], [3, 5]),
    row("SigLIP2", ["0.656", "0.917", "0.670", "23.90", "0.401", "49%"]),
    row("PE-Lang L", ["0.400", "0.888", "0.698", "26.01", "0.414", "27%"]),
    row("Inkling 2 Small", ["0.403", "0.901", "0.687", "24.28", "0.434", "25%"]),
    row("Inkling 2 Mini", ["0.496", "0.900", "0.686", "24.01", "0.428", "27%"]),
    row("Muse Glimmer", ["0.703", "0.918", "0.659", "24.30", "0.214", "52%"], [0]),
    row("GLM 5.3 Flash", ["0.683", "0.919", "0.643", "24.35", "0.382", "45%"], [1]),
    row("Nemotron 3.5 Super VL", ["0.480", "0.902", "0.690", "23.06", "0.502", "36%"]),
    row("Nemotron 3 Nano Omni", ["0.544", "0.905", "0.641", "24.39", "0.419", "46%"]),
    row("Nemotron 3.5 Bolt", ["0.484", "0.895", "—", "—", "—", "—"]),
    row("Qwen3.8 27B", ["0.463", "0.878", "0.674", "24.24", "0.378", "30%"]),
    row("Qwen3.8 Flash-Next", ["0.448", "0.891", "0.662", "24.50", "0.392", "—"]),
    row("DeepSeek V4.1 Flash 1017", ["0.379", "0.881", "0.639", "24.91", "0.391", "28%"]),
    row("Hy4", ["0.418", "0.884", "0.617", "26.11", "0.340", "21%"]),
    row("Hy4 Flash", ["0.349", "0.876", "0.665", "24.32", "0.389", "24%"]),
    row("Kimi K2.6", ["0.388", "0.888", "0.659", "25.51", "0.365", "28%"]),
    row("Kimi K3", ["0.228", "0.852", "0.655", "27.03", "0.333", "20%"]),
    row("Kimi K3.1 Pro", ["0.234", "0.851", "0.652", "26.38", "0.346", "22%"]),
    row("Gemma 4 31B", ["0.329", "0.876", "0.555", "27.25", "0.304", "30%"]),
    row("Mistral Large 4", ["0.342", "0.871", "0.656", "25.54", "0.175", "—"]),
    row("MiMo V2.6 Pro", ["0.240", "0.825", "0.648", "25.53", "0.363", "—"]),
    row("MiMo V2.6 Flash", ["0.239", "0.830", "0.652", "25.55", "0.367", "—"]),
    row("MiniMax M3", ["0.087", "0.575", "0.601", "28.42", "0.231", "13%"]),
    row("MiniMax M3.1 Flash", ["0.083", "0.583", "0.585", "28.50", "0.227", "18%"]),
  ],
  results: [
    {
      id: "result-1",
      kicker: "Finding 1",
      title: "The final layer is the wrong place to read a VLM tower",
      body: "Almost every tower reads depth and normals best from a middle layer. The four standalone encoders lose little by their final layer. Towers taken from VLMs often lose a lot. Nine of 20 give up more than 0.10 d1 by the end, and Mistral Large 4 and Qwen3.8 Flash-Next give up most of their depth signal.",
      blocks: [
        {
          figure: {
            src: POSTPLAN_ASSETS.v41Fig2Peaks,
            alt: "DIODE depth d1 across relative depth for 24 towers, with stars marking each tower's depth peak",
            label: "Figure 2",
            title: "Depth peaks before the final layer",
            caption: "Stars mark each tower's depth peak in the matched arm.",
          },
        },
        { text: "Projectors give most of that loss back. For 16 of 20 VLM towers the projector reads depth better than the final tower layer. Only for GLM 5.3 Flash and Gemma 4 31B does it beat the tower's best layer, and it never does on normals." },
        {
          figure: {
            src: POSTPLAN_ASSETS.v41Fig3TowerVsProjector,
            alt: "Final tower layer, best tower layer and projector output on DIODE depth and normal error for 24 towers",
            label: "Figure 3",
            title: "The best tower layer beats the projector",
            caption: "Right is better in both panels. The normal-error axis is reversed.",
            notes: ["The four encoders above the line have no projector."],
            wide: true,
          },
        },
        { text: "The gain depends on the task. The projector usually wins on DIODE and NAVI. ScanNet reverses, with most towers matching points better before the projector." },
        {
          matrix: {
            ...v3.results[1].matrix!,
            wide: true,
            rows: [
              matrixRow("Muse Glimmer", "p+.026 p+.093 p+0.79° p+2.89° n−.004 p+.106 p+.032 p+.133"),
              matrixRow("GLM 5.3 Flash", "p+.038 n−.072 p+0.97° u+0.10° u−.002 p+.037 n−.003 p+.015"),
              matrixRow("Gemma 4 31B", "p+.101 p+.056 p+2.72° p+2.31° p+.026 p+.042 n−.001 p+.012"),
              matrixRow("DeepSeek V4.1 Flash 1017", "p+.077 p+.113 p+3.58° u+0.23° n−.007 p+.014 n−.020 n−.029"),
              matrixRow("Hy4", "p+.089 n−.074 p+3.90° p+0.87° p+.007 p+.005 n−.007 p+.051"),
              matrixRow("Hy4 Flash", "p+.029 n−.122 p+1.38° n−0.41° n−.007 p+.009 n−.019 p+.018"),
              matrixRow("Kimi K2.6", "p+.017 u+.020 p+2.20° p+3.11° n−.005 p+.057 p+.008 p+.115"),
              matrixRow("Kimi K3", "p+.078 p+.027 p+2.50° p+2.83° u+.001 p+.059 p+.021 n−.014"),
              matrixRow("Kimi K3.1 Pro", "p+.079 p+.016 p+2.65° p+2.91° p+.004 p+.056 p+.022 n−.008"),
              matrixRow("Qwen3.8 27B", "p+.058 p+.160 p+4.31° p+4.44° u−.002 p+.019 n−.019 p+.022"),
              matrixRow("Qwen3.8 Flash-Next", "p+.368 p+.358 p+17.19° p+17.85° p+.019 p+.020 n−.022 p+.058"),
              matrixRow("Nemotron 3 Nano Omni", "u−.009 n−.050 p+0.37° n−0.47° n−.011 u+.002 n−.021 n−.011"),
              matrixRow("Nemotron 3.5 Super VL", "n−.057 n−.151 n−1.55° n−1.60° n−.016 n−.056 n−.067 n−.131"),
              matrixRow("Inkling 2 Small", "u−.007 p+.018 p+0.40° p+3.76° n−.007 p+.016 n−.021 n−.016"),
              matrixRow("Inkling 2 Mini", "p+.027 p+.034 p+0.36° p+3.59° n−.005 p+.016 n−.018 u+.000"),
              matrixRow("Mistral Large 4", "p+.295 p+.097 p+11.67° p+5.68° p+.045 p+.151 p+.012 p+.088"),
              matrixRow("MiMo V2.6 Pro", "p+.097 n−.364 p+6.73° u−0.29° p+.018 p+.008 n−.017 p+.027"),
              matrixRow("MiMo V2.6 Flash", "p+.173 n−.063 p+8.90° p+0.48° p+.033 p+.029 n−.010 p+.019"),
              matrixRow("MiniMax M3", "n−.102 n−.082 n−3.53° u+0.22° n−.117 u−.004 n−.024 u−.002"),
              matrixRow("MiniMax M3.1 Flash", "n−.078 n−.207 n−2.40° u+0.28° n−.068 p+.006 n−.014 p+.008"),
            ],
          },
        },
        { text: "Recognition has the same problem, with a cheaper fix. Read as released, the final layer of eight VLM towers scores well below what it scores once each channel is standardized, and four of them sit near chance. The information is there, but channel scale hides it from the probe. Standalone encoders score the same either way." },
        {
          figure: {
            src: POSTPLAN_ASSETS.v41Fig5Standardize,
            alt: "Recognition top-1 at 1% labels for 25 towers, as released and after standardizing channels",
            label: "Figure 5",
            title: "Standardizing channels rescues eight final layers",
            caption: "Recognition top-1 at 1% labels, before and after standardizing channels ahead of PCA.",
            notes: ["Labels show shifts above 0.10."],
          },
        },
      ],
    },
    {
      ...v4.results[1],
      blocks: [
        {
          figure: {
            src: POSTPLAN_ASSETS.v41Fig6Scatter,
            alt: "Scatter of 24 towers: recognition top-1 at 1% labels against NAVI recall at 2 cm",
            label: "Figure 6",
            title: "Recognition and correspondence do not move together",
            caption: "Blue marks the four standalone encoders.",
            notes: ["NAVI reads the final tower layer.", "Recognition standardizes channels."],
          },
        },
        { text: "With full labels most towers finish within 0.05 of the leader. At 1% labels they spread from 0.08 to 0.70, which is why the scatter uses that readout." },
        {
          figure: {
            src: POSTPLAN_ASSETS.v41Fig7LabelBudget,
            alt: "Recognition top-1 against labelled fraction for 25 towers, channels standardized before PCA",
            label: "Figure 7",
            title: "Recognition rankings change with label budget",
            caption: "Channels are standardized before PCA.",
          },
        },
      ],
    },
    {
      id: "result-3",
      kicker: "Finding 3",
      title: "Family sets the profile, but the task picks the sibling.",
      body: "A tower's family tells you much of its profile. Variants within one generation often land close together. A new generation can move the profile in either direction. DINOv3 improves on DINOv2 at few-label recognition, Nemotron 3.5 Super VL improves on Nemotron 3 Nano Omni on NAVI, and Kimi K3 falls behind Kimi K2.6 at few-label recognition. Among siblings, Inkling 2 Mini improves on Inkling 2 Small with few labels and scores similarly with full labels. Hy4 Flash leads Hy4 on depth and SPair correspondence. Hy4 leads on few-label recognition.",
      figure: {
        src: POSTPLAN_ASSETS.v41Fig8Siblings,
        alt: "Seven probe scores for ten related tower pairs",
        label: "Figure 8",
        title: "Most sibling profiles stay close",
        caption: "Hollow marks the first tower in each row, filled the second. Grey dots are every other tower.",
        notes: [
          "Each panel has its own scale. Right is better in all seven.",
          "Depth and normals read the best tower layer. Correspondence reads the final one.",
        ],
        wide: true,
      },
      separated: true,
    },
  ],
  choose: {
    ...v4.choose!,
    rows: v4.choose!.rows.map((r) =>
      r.priority === "Spatial work inside an existing VLM" ? { ...r, pick: "Nemotron 3.5 Super VL" } : r,
    ),
  },
  limitsHeading: "What v4.1 does not establish",
  limits: [
    ...v4.limits.slice(0, 3),
    "Nemotron 3.5 Bolt ships without a tower stage, and Nemotron 3.5 Super VL's tower cells precede its final LayerNorm.",
    ...v4.limits.slice(4),
  ],
  explorerTowers: [
    v4Tower("dinov3", { navi: "0.541 · rank 1 of 24", sem: "0.915 · rank 4 of 25", few: "0.530 · rank 5 of 25" }),
    v4Tower("dinov2", { navi: "0.539 · rank 2 of 24", sem: "0.908 · rank 5 of 25", few: "0.377 · rank 16 of 25" }),
    v4Tower("nemotron_3_5_super", {
      buttonLabel: "Nemotron 3.5 Super VL — best VLM tower",
      plateAlt: "Nemotron 3.5 Super VL tower PCA plate",
      plateLabel: "Nemotron 3.5 Super VL · tower · 28 x 28",
      name: "Nemotron 3.5 Super VL looks mottled",
      navi: "0.502 · rank 3 of 24",
      sem: "0.902 · rank 7 of 25",
      few: "0.480 · rank 8 of 25",
    }),
    v4Tower("muse_glimmer", { navi: "0.214 · rank 23 of 24", sem: "0.918 · rank 2 of 25", few: "0.703 · rank 1 of 25" }),
  ],
  changelog: [
    { date: "Dec 2026", html: "Vision Tower Bench v4.1 adds three new towers and uses new DeepSeek V4.1 Flash checkpoint." },
    { date: "Nov 2026", html: `Vision Towers for Inkling 2 Mini, Hy4, and Hy4 Flash published on ${HF_COLLECTION}.` },
    {
      date: "Nov 2026",
      html: `Vision Tower for DeepSeek V4.1 Flash updated to the Oct. 17 checkpoint on ${hfLink("https://huggingface.co/immanuelpeter/DeepSeek-ViT")}.`,
    },
    ...v4.changelog.slice(0, 6),
    { date: "Oct 2026", html: `Vision Towers for Nemotron 3.5 Super VL and Nemotron 3.5 Bolt published on ${HF_COLLECTION}.` },
    v4.changelog[7],
    { date: "Sept 2026", html: `Vision Towers for Gemma 4 31B, MiniMax M3 and GLM 5.3 Flash published on ${HF_COLLECTION}.` },
    ...v4.changelog.slice(9, 12),
    { date: "Sept 2026", html: `Vision Towers for Kimi K2.6, Kimi K3, Muse Glimmer and Qwen3.8 27B published on ${HF_COLLECTION}.` },
  ],
};

const v41Tower = (key: string, changes: Partial<VTBExplorerTower>): VTBExplorerTower => ({
  ...v41.explorerTowers.find((t) => t.key === key)!,
  ...changes,
});

const v41Figure = (i: number, block: number) => (v41.results[i].blocks![block] as { figure: VTBFigure }).figure;

const v42: VTBVersion = {
  ...v41,
  id: "v4.2",
  selectorLabel: "v4.2",
  lede: v41.lede.replace("twenty-five", "twenty-six"),
  tableFootnote: [
    ...v41.tableFootnote.slice(0, 3),
    "MiMo V2.6, Mistral Large 4, Qwen3.8 Flash-Next and Qwen4 35B-A3B have no occlusion entry because outlier channels dominate the final tower layer.",
    ...v41.tableFootnote.slice(4),
  ],
  rows: v41.rows.flatMap((r) => {
    if (r.tower === "DeepSeek V4.1 Flash 1017") {
      return [row("DeepSeek V4.1 Flash 1214", ["0.359", "0.870", "0.652", "24.57", "0.397", "30%"])];
    }
    if (r.tower === "Qwen3.8 Flash-Next") {
      return [r, row("Qwen4 35B-A3B", ["0.406", "0.884", "0.654", "24.39", "0.383", "—"])];
    }
    return [r];
  }),
  results: [
    {
      ...v41.results[0],
      body: v41.results[0].body.replace("Nine of 20", "Eleven of 21"),
      blocks: [
        {
          figure: {
            ...v41Figure(0, 0),
            src: POSTPLAN_ASSETS.v42Fig2Peaks,
            alt: "DIODE depth d1 across relative depth for 25 towers, with stars marking each tower's depth peak",
          },
        },
        { text: "Projectors give most of that loss back. For 17 of 21 VLM towers the projector reads depth better than the final tower layer. Only for GLM 5.3 Flash and Gemma 4 31B does it beat the tower's best layer, and it never does on normals." },
        {
          figure: {
            ...v41Figure(0, 2),
            src: POSTPLAN_ASSETS.v42Fig3TowerVsProjector,
            alt: "Final tower layer, best tower layer and projector output on DIODE depth and normal error for 25 towers",
          },
        },
        v41.results[0].blocks![3],
        {
          matrix: {
            ...(v41.results[0].blocks![4] as { matrix: VTBMatrix }).matrix,
            rows: (v41.results[0].blocks![4] as { matrix: VTBMatrix }).matrix.rows.flatMap((r) => {
              if (r.name === "DeepSeek V4.1 Flash 1017") {
                return [matrixRow("DeepSeek V4.1 Flash 1214", "p+.100 n−.051 p+3.90° u+0.09° n−.009 p+.006 n−.025 n−.043")];
              }
              if (r.name === "Qwen3.8 Flash-Next") {
                return [r, matrixRow("Qwen4 35B-A3B", "p+.199 p+.336 p+17.14° p+15.91° p+.013 p+.026 n−.017 p+.078")];
              }
              return [r];
            }),
          },
        },
        { text: "Recognition has the same problem, with a cheaper fix. Read as released, the final layer of nine VLM towers scores well below what it scores once each channel is standardized, and five of them sit near chance. The information is there, but channel scale hides it from the probe. Standalone encoders score the same either way." },
        {
          figure: {
            ...v41Figure(0, 6),
            src: POSTPLAN_ASSETS.v42Fig5Standardize,
            alt: "Recognition top-1 at 1% labels for 26 towers, as released and after standardizing channels",
            title: "Standardizing channels rescues nine final layers",
          },
        },
      ],
    },
    {
      ...v41.results[1],
      blocks: [
        {
          figure: {
            ...v41Figure(1, 0),
            src: POSTPLAN_ASSETS.v42Fig6Scatter,
            alt: "Scatter of 25 towers: recognition top-1 at 1% labels against NAVI recall at 2 cm",
          },
        },
        v41.results[1].blocks![1],
        {
          figure: {
            ...v41Figure(1, 2),
            src: POSTPLAN_ASSETS.v42Fig7LabelBudget,
            alt: "Recognition top-1 against labelled fraction for 26 towers, channels standardized before PCA",
          },
        },
      ],
    },
    {
      ...v41.results[2],
      figure: {
        ...v41.results[2].figure!,
        src: POSTPLAN_ASSETS.v42Fig8Siblings,
      },
    },
  ],
  limitsHeading: "What v4.2 does not establish",
  limits: [
    ...v41.limits.slice(0, 2),
    "Outlier channels dominate the final tower layer of MiMo V2.6 Pro, MiMo V2.6 Flash, Mistral Large 4, Qwen3.8 Flash-Next, and Qwen4 35B-A3B.",
    ...v41.limits.slice(3),
  ],
  explorerTowers: [
    v41Tower("dinov3", { navi: "0.541 · rank 1 of 25", sem: "0.915 · rank 4 of 26", few: "0.530 · rank 5 of 26" }),
    v41Tower("dinov2", { navi: "0.539 · rank 2 of 25", sem: "0.908 · rank 5 of 26", few: "0.377 · rank 16 of 26" }),
    v41Tower("nemotron_3_5_super", { navi: "0.502 · rank 3 of 25", sem: "0.902 · rank 7 of 26", few: "0.480 · rank 8 of 26" }),
    v41Tower("muse_glimmer", { navi: "0.214 · rank 24 of 25", sem: "0.918 · rank 2 of 26", few: "0.703 · rank 1 of 26" }),
  ],
  changelog: [
    { date: "Dec 2026", html: "Vision Tower Bench v4.2 adds Qwen4 35B-A3B and uses the DeepSeek V4.1 Flash 1214 checkpoint." },
    { date: "Dec 2026", html: `Vision Tower for Qwen4 35B-A3B published on ${hfLink("https://huggingface.co/immanuelpeter/Qwen4-35B-A3B-Vision")}.` },
    { date: "Dec 2026", html: `Vision Tower for DeepSeek V4.1 Flash updated to the 1214 checkpoint on ${hfLink("https://huggingface.co/immanuelpeter/DeepSeek-ViT")}.` },
    { date: "Dec 2026", html: "Vision Tower Bench v4.1 adds three new towers and uses the DeepSeek V4.1 Flash 1017 checkpoint." },
    ...v41.changelog.slice(1).map((c) =>
      c.html.startsWith("Vision Towers for Inkling 2 Small ")
        ? { ...c, html: c.html.replace("Vision Towers", "Vision Tower") }
        : { ...c, html: c.html.replace("the Oct. 17 checkpoint", "the 1017 checkpoint") },
    ),
  ],
};

const v42Figure = (i: number, block: number) => (v42.results[i].blocks![block] as { figure: VTBFigure }).figure;
const v42Matrix = (v42.results[0].blocks![4] as { matrix: VTBMatrix }).matrix;

const v5: VTBVersion = {
  ...v42,
  id: "v5",
  selectorLabel: "v5",
  lede: "We probed twenty-seven frozen vision towers across layers. The final layer is rarely the best place to read a tower taken from a VLM, no tower leads both recognition and spatial tasks, and a newer checkpoint can leave the vision tower worse than the one it replaces.",
  findingCards: [
    v42.findingCards[0],
    v42.findingCards[1],
    { n: "Finding 3", title: "Newer checkpoints can regress the vision tower", href: "#result-3" },
  ],
  tableFootnote: [
    "Recognition standardizes channels before PCA. GLM 5.3 Flash, SigLIP2 and DINOv3 sit within 0.004 at full labels; treat them as tied.",
    ...v42.tableFootnote.slice(1, 3),
    "MiMo V2.6, Mistral Large 4, Mistral 5 Nano, Qwen3.8 Flash-Next and Qwen4 35B-A3B have no occlusion entry because outlier channels dominate the final tower layer.",
    ...v42.tableFootnote.slice(4),
  ],
  rows: v42.rows.flatMap((r) => {
    if (r.tower === "Muse Glimmer") {
      return [row("Muse Glimmer 1.5", ["0.519", "0.914", "0.656", "26.13", "0.228", "46%"])];
    }
    if (r.tower === "GLM 5.3 Flash") {
      return [row("GLM 5.3 Flash", ["0.683", "0.919", "0.643", "24.35", "0.382", "45%"], [0, 1])];
    }
    if (r.tower === "Mistral Large 4") {
      return [r, row("Mistral 5 Nano", ["0.280", "0.869", "0.649", "24.97", "0.173", "—"])];
    }
    return [r];
  }),
  results: [
    {
      ...v42.results[0],
      body: "Almost every tower reads depth and normals best from a middle layer. The four standalone encoders lose little by their final layer. Towers taken from VLMs often lose a lot. Twelve of 22 give up more than 0.10 d1 by the end, and Mistral 5 Nano, Mistral Large 4 and Qwen3.8 Flash-Next give up most of their depth signal.",
      blocks: [
        {
          figure: {
            ...v42Figure(0, 0),
            src: POSTPLAN_ASSETS.v5Fig2Peaks,
            svg: { width: 720, height: 540 },
            alt: "DIODE depth d1 across relative depth for 26 towers, with stars marking each tower's depth peak",
          },
        },
        { text: "Projectors give most of that loss back. In Figure 3, the projector reads depth better than the final tower layer for 18 of 22 VLM towers. Only for GLM 5.3 Flash and Gemma 4 31B does it beat the tower's best layer, and it never does on normals." },
        {
          figure: {
            ...v42Figure(0, 2),
            src: POSTPLAN_ASSETS.v5Fig3TowerVsProjector,
            svg: { width: 1032, height: 666 },
            alt: "Final tower layer, best tower layer and projector output on DIODE depth and normal error for 26 towers",
          },
        },
        v42.results[0].blocks![3],
        {
          matrix: {
            ...v42Matrix,
            rows: v42Matrix.rows.flatMap((r) => {
              if (r.name === "Muse Glimmer") {
                return [matrixRow("Muse Glimmer 1.5", "p+.106 p+.104 p+3.39° p+5.69° p+.008 p+.071 p+.008 p+.035")];
              }
              if (r.name === "Mistral Large 4") {
                return [r, matrixRow("Mistral 5 Nano", "p+.495 p+.198 p+19.97° p+6.54° p+.040 p+.185 p+.021 p+.160")];
              }
              return [r];
            }),
          },
        },
        { text: "Recognition has the same problem, with a cheaper fix. Read as released, the final layer of nine VLM towers scores well below what it scores once each channel is standardized, and six of them sit near chance. The information is there, but channel scale hides it from the probe. Standalone encoders score the same either way." },
        {
          figure: {
            ...v42Figure(0, 6),
            src: POSTPLAN_ASSETS.v5Fig5Standardize,
            svg: { width: 720, height: 676 },
            alt: "Recognition top-1 at 1% labels for 27 towers, as released and after standardizing channels",
          },
        },
      ],
    },
    {
      ...v42.results[1],
      body: "Recognition and correspondence are separate skills. A tower's rank on one recognition readout predicts its rank on another, and the same holds among correspondence sets, but rank on one side only loosely predicts rank on the other. GLM 5.3 Flash leads few-label recognition and sits mid-pack on NAVI. DINOv2 is second on NAVI and in the bottom half on few-label recognition. DINOv3 comes closest to having both, first on NAVI and fourth at 1% labels.",
      blocks: [
        {
          figure: {
            ...v42Figure(1, 0),
            src: POSTPLAN_ASSETS.v5Fig6Scatter,
            svg: { width: 720, height: 540 },
            alt: "Scatter of 26 towers: recognition top-1 at 1% labels against NAVI recall at 2 cm",
            caption: "Dark points mark the four standalone encoders.",
          },
        },
        { text: "With full labels most towers finish within 0.05 of the leader. At 1% labels they spread from 0.08 to 0.68, which is why the scatter uses that readout." },
        {
          figure: {
            ...v42Figure(1, 2),
            src: POSTPLAN_ASSETS.v5Fig7LabelBudget,
            svg: { width: 720, height: 560 },
            alt: "Recognition top-1 against labelled fraction for 27 towers, channels standardized before PCA",
          },
        },
      ],
    },
    {
      id: "result-3",
      kicker: "Finding 3",
      title: "Newer checkpoints can regress the vision tower",
      body: "A new generation or an update in place can leave a vision tower with weaker frozen features. When a VLM leaves the tower unfrozen through post-training or RL for reasoning and agentic work, gradients from the language model reshape the upper layers for end-to-end task reward rather than transferable representations. That co-adaptation can erode few-label recognition and late-layer geometry even when the full VLM improves. Probe the checkpoint you plan to ship, even when the name has barely changed.",
      figure: {
        src: POSTPLAN_ASSETS.v5Fig8Updates,
        svg: { width: 1032, height: 508 },
        alt: "Change on five probes across eight checkpoint and generation updates",
        label: "Figure 8",
        title: "Updates are not always clean wins",
        notes: [
          "Best depth and best normals use the best tower layer; the other panels use the final one.",
          "Pale dots are the other v5 towers.",
        ],
        wide: true,
      },
      separated: true,
    },
  ],
  choose: {
    ...v42.choose!,
    rows: v42.choose!.rows.map((r) => {
      if (r.priority === "Recognition with few labels") return { ...r, pick: "GLM 5.3 Flash, SigLIP2" };
      if (r.priority === "Recognition with abundant labels") return { ...r, pick: "GLM 5.3 Flash, SigLIP2, DINOv3, Muse Glimmer 1.5" };
      if (r.priority === "Robustness to occlusion") return { ...r, pick: "DINOv2, SigLIP2" };
      return r;
    }),
  },
  limitsHeading: "What v5 does not establish",
  limits: [
    ...v42.limits.slice(0, 2),
    "Outlier channels dominate the final tower layer of MiMo V2.6 Pro, MiMo V2.6 Flash, Mistral Large 4, Mistral 5 Nano, Qwen3.8 Flash-Next, and Qwen4 35B-A3B.",
    ...v42.limits.slice(3),
  ],
  explorerTowers: [
    v41Tower("dinov3", { navi: "0.541 · rank 1 of 26", sem: "0.915 · rank 3 of 27", few: "0.530 · rank 4 of 27" }),
    v41Tower("dinov2", { navi: "0.539 · rank 2 of 26", sem: "0.908 · rank 5 of 27", few: "0.377 · rank 16 of 27" }),
    v41Tower("nemotron_3_5_super", { navi: "0.502 · rank 3 of 26", sem: "0.902 · rank 7 of 27", few: "0.480 · rank 8 of 27" }),
    v21Tower("glm_5_3_flash", {
      buttonLabel: "GLM 5.3 Flash — recognition leader",
      note: "The eagle is hard to pick out. It still leads recognition at both label budgets and sits mid-pack on NAVI.",
      navi: "0.382 · rank 13 of 26",
      sem: "0.919 · rank 1 of 27",
      few: "0.683 · rank 1 of 27",
    }),
  ],
  changelog: [
    { date: "Dec 2026", html: "Vision Tower Bench v5 adds Mistral 5 Nano and uses the Muse Glimmer 1.5 checkpoint." },
    { date: "Dec 2026", html: `Vision Tower for Mistral 5 Nano published on ${hfLink("https://huggingface.co/immanuelpeter/PixtralViT-Nano-5")}.` },
    { date: "Dec 2026", html: `Vision Tower for Muse Glimmer updated to the 1.5 checkpoint on ${hfLink("https://huggingface.co/immanuelpeter/Muse-Glimmer-Vision")}.` },
    ...v42.changelog,
  ],
};

// To publish a new version, append a new VTBVersion here with its own
// figure URLs. The selector, ?v= routing, and explorer all key off this list.
export const VTB_VERSIONS: VTBVersion[] = [v1, v2, v21, v3, v4, v41, v42, v5];

export const VTB_DEFAULT_VERSION = "v5";

export const VTB_ROW_BADGES: Record<string, Record<string, VTBTableBadge>> = {
  "v4.2": {
    "DeepSeek V4.1 Flash 1214": "updated",
    "Qwen4 35B-A3B": "new",
  },
  v5: {
    "Muse Glimmer 1.5": "updated",
    "Mistral 5 Nano": "new",
  },
};

export function getVTBVersion(id: string | undefined | null): VTBVersion {
  return (
    VTB_VERSIONS.find((v) => v.id === id) ??
    VTB_VERSIONS.find((v) => v.id === VTB_DEFAULT_VERSION)!
  );
}
