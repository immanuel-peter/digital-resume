import type { Metadata } from "next";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { instrumentSans } from "../../fonts";
import { ENCODERS, RESEED_SWING } from "./data";
import LeanDemo from "./LeanDemo";
import { BLUE, Bar, Cap, ExternalLink, ORANGE, P, RowHead, Table, Td, pct } from "./ui";

export const metadata: Metadata = {
  title: "Late ≠ last",
  description: "Do spatial questions want a middle layer?",
};

const GQA_ROWS = [
  { name: "DINOv3", peak: "L24", best: "L24", atPeak: "0.417", atBest: "0.417" },
  { name: "SigLIP2", peak: "L27", best: "L27", atPeak: "0.457", atBest: "0.457" },
  { name: "Muse Glimmer", peak: "L50", best: "L50", atPeak: "0.425", atBest: "0.425" },
  { name: "PE-Lang-L", peak: "L23", best: "L20", atPeak: "0.382", atBest: "0.385" },
  { name: "GLM 5.3 Flash", peak: "L24", best: "L21", atPeak: "0.330", atBest: "0.431", worst: true },
  { name: "Nemotron 3.5 Super", peak: "L32", best: "L28", atPeak: "0.333", atBest: "0.434", worst: true },
];

const BLACK_IMAGE = [
  { title: "GQA", real: 0.417, black: 0.318, color: BLUE },
  { title: "CV-Bench spatial", real: 0.546, black: 0.519, color: ORANGE },
];

const CORRELATIONS = [
  { pair: "Recognition → GQA", r: "+0.70", color: BLUE, p: "<0.001", match: "3/6" },
  { pair: "Recognition → spatial, bias-free", r: "+0.62", color: BLUE, p: "—", match: "—" },
  { pair: "Geometry → spatial, bias-free", r: "+0.34", p: "0.11", match: "5/6" },
  { pair: "Geometry → spatial, original", r: "−0.38", color: ORANGE, p: "0.07", match: "1/6" },
];

const TAKEAWAYS = ["Don’t default to the last layer.", "Use a recognition probe to rule out early layers.", "Run a black-image check before trusting any benchmark to rank layers."];

const NOISE_GRID = "grid grid-cols-[1fr_auto] items-center gap-x-4 sm:grid-cols-[170px_1fr_64px]";
const spatialX = (v: number) => ((v - 0.5) / 0.12) * 100;

function Row({ children }: { children: ReactNode }) {
  return <section className="border-t border-[#e6e6e3] py-[72px]">{children}</section>;
}

function Sub({ kicker, title, children }: { kicker: string; title: string; children: ReactNode }) {
  return (
    <section className="border-t border-dashed border-[#e6e6e3] py-12">
      <div className="mb-2.5 text-[12.5px] font-semibold tracking-[0.06em] uppercase" style={{ color: ORANGE }}>
        {kicker}
      </div>
      <h3 className="mb-4 text-2xl leading-[1.25] font-semibold tracking-[-0.015em]">{title}</h3>
      {children}
    </section>
  );
}

function H2({ children }: { children: ReactNode }) {
  return <h2 className="mb-4 text-[28px] leading-[1.2] font-semibold tracking-[-0.02em]">{children}</h2>;
}

function Arrow() {
  return (
    <span className="text-[#8c8c88]" aria-hidden="true">
      →
    </span>
  );
}

function PipelineFigure() {
  return (
    <figure className="mt-10">
      <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
        <div className="rounded-[10px] bg-[#efefec] px-[18px] py-3.5 font-medium">Image</div>
        <Arrow />
        <div className="flex items-center gap-3 rounded-[10px] bg-[#efefec] px-4 py-3">
          <div className="flex w-[70px] flex-col gap-[3px]">
            {[BLUE, "#d6d6d1", ORANGE, "#d6d6d1", "#d6d6d1"].map((color, i) => (
              <div key={i} className="h-1.5 rounded-[2px]" style={{ background: color }} />
            ))}
          </div>
          <div>
            <div className="font-medium">Vision encoder</div>
            <div className="text-[12.5px] text-[#74746f]">frozen, read at layer ℓ</div>
          </div>
        </div>
        <Arrow />
        <div className="rounded-[10px] border-[1.5px] border-[#141414] px-4 py-3">
          <div className="font-medium">Projector</div>
          <div className="text-[12.5px] font-semibold">trained</div>
        </div>
        <Arrow />
        <div className="rounded-[10px] bg-[#efefec] px-4 py-3">
          <div className="font-medium">Qwen3-4B</div>
          <div className="text-[12.5px] text-[#74746f]">frozen</div>
        </div>
        <Arrow />
        <div className="rounded-[10px] bg-[#efefec] px-[18px] py-3.5 text-[15px]">“The lamp is closer.”</div>
      </div>
      <figcaption className="mt-4 text-center text-[13.5px] font-medium text-[#74746f]">
        A VLM reads one encoder layer, ℓ. Blue marks where recognition peaks, orange where geometry peaks. In every run here, only ℓ changes and only the projector learns.
      </figcaption>
    </figure>
  );
}

function LayerStrips() {
  return (
    <div className="mt-7 flex flex-col gap-0.5">
      {ENCODERS.map((e) => {
        const depthOf = (layer: number) => e.layers.find((l) => l.layer === layer)!.depth;
        const gap = depthOf(e.bestSpatial) - depthOf(e.bestGqa);
        const spread = (isRight: boolean) => (Math.abs(gap) >= 0.15 ? "" : isRight ? "max-sm:-translate-x-1/4" : "max-sm:-translate-x-3/4");
        return (
          <div key={e.name} className="flex min-h-16 flex-wrap items-center gap-x-3.5 sm:flex-nowrap">
            <div className="w-full flex-none pt-3 text-[13.5px] font-medium text-[#5c5c58] sm:w-[136px] sm:pt-0">{e.name}</div>
            <div className="relative mr-[26px] h-[62px] flex-1">
              <div className="absolute inset-x-0 top-[33px] h-px bg-[#dcdcd8]" />
              {e.layers.map((l) => {
                const left = pct(l.depth * 100);
                const dot = l.layer === e.recognitionPeak ? BLUE : l.layer === e.geometryPeak ? ORANGE : "#c9c9c5";
                return (
                  <Fragment key={l.layer}>
                    {l.layer === e.bestGqa && (
                      <div className={`absolute top-0 -translate-x-1/2 ${spread(gap < 0)} rounded-full px-[7px] py-0.5 text-[11px] font-semibold whitespace-nowrap text-white`} style={{ left, background: BLUE }}>
                        GQA
                      </div>
                    )}
                    {l.layer === e.bestSpatial && (
                      <div className={`absolute top-0 -translate-x-1/2 ${spread(gap > 0)} rounded-full border-[1.5px] bg-[#fafafa] px-1.5 py-px text-[11px] font-semibold whitespace-nowrap`} style={{ left, borderColor: ORANGE, color: ORANGE }}>
                        Spatial
                      </div>
                    )}
                    <div className="absolute top-[33px] size-3 -translate-1/2 rounded-full" style={{ left, background: dot }} />
                    <div className="absolute top-[43px] -translate-x-1/2 text-[11.5px] whitespace-nowrap text-[#74746f]" style={{ left }}>
                      L{l.layer}
                    </div>
                  </Fragment>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function GqaScatter() {
  return (
    <div className="relative h-[300px] bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.06)]" role="img" aria-label="Scatter of GQA score against recognition probe score, both as within-encoder z-scores, for all 24 models">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
        <line x1="0" y1="85" x2="100" y2="28" stroke="#141414" strokeWidth="1" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />
      </svg>
      {ENCODERS.flatMap((e) =>
        e.layers.map((l) => (
          <div
            key={`${e.name}-${l.layer}`}
            className="absolute -mt-[5px] -ml-[5px] size-2.5 rounded-full"
            style={{ left: pct(((l.recognitionZ + 2) / 3.25) * 100), top: pct(((2 - l.gqaZ) / 4) * 100), background: l.depth === 1 && l.layer === e.worstGqa ? ORANGE : BLUE }}
          />
        )),
      )}
      <div className="absolute top-2.5 left-3 text-[12.5px] text-[#74746f]">GQA, z</div>
      <div className="absolute right-3 bottom-2.5 text-[12.5px] text-[#74746f]">Recognition probe, z</div>
    </div>
  );
}

function NoiseZones() {
  return (
    <div className="mt-7">
      <div className={`${NOISE_GRID} pb-1 text-xs text-[#74746f]`}>
        <span className="col-start-2 text-right sm:col-start-3">Lead</span>
      </div>
      {ENCODERS.map((e) => {
        const scores = e.layers.map((l) => l.spatial);
        const hi = Math.max(...scores);
        const lo = Math.min(...scores);
        const next = Math.max(...scores.filter((v) => v !== hi));
        return (
          <div key={e.name} className={`${NOISE_GRID} border-b border-[#ececea] pt-2 sm:h-11 sm:pt-0`}>
            <span className="text-sm">{e.name}</span>
            <div className="relative col-span-2 row-start-2 h-9 sm:col-span-1 sm:col-start-2 sm:row-start-1 sm:h-full">
              <div
                className="absolute top-1/2 -mt-3 h-6 border-l-[1.5px] border-dashed bg-[rgba(194,65,12,0.07)]"
                style={{ left: pct(spatialX(hi - RESEED_SWING)), width: pct(spatialX(hi) - spatialX(hi - RESEED_SWING)), borderColor: ORANGE }}
              />
              <div className="absolute top-1/2 -mt-px h-0.5 bg-[#d6d6d2]" style={{ left: pct(spatialX(lo)), width: pct(spatialX(hi) - spatialX(lo)) }} />
              {scores.map((v, i) => (
                <div key={i} className={`absolute top-1/2 rounded-full ${v === hi ? "-mt-[7px] -ml-[7px] size-3.5" : "-mt-[5px] -ml-[5px] size-2.5"}`} style={{ left: pct(spatialX(v)), background: v === hi ? ORANGE : "#b5b5b0" }} />
              ))}
            </div>
            <span className="col-start-2 row-start-1 text-right text-[13.5px] font-semibold tabular-nums sm:col-start-3">+{((hi - next) * 100).toFixed(1)}</span>
          </div>
        );
      })}
      <div className={NOISE_GRID}>
        <div className="relative col-span-2 mt-2 h-[22px] text-xs text-[#8c8c88] sm:col-span-1 sm:col-start-2">
          <span className="absolute left-0">0.50</span>
          <span className="absolute left-1/3 -translate-x-1/2">0.54</span>
          <span className="absolute left-2/3 -translate-x-1/2">0.58</span>
          <span className="absolute right-0">0.62</span>
        </div>
      </div>
      <ul className="mt-2.5 list-disc pl-[18px] text-[13.5px] leading-normal font-medium text-[#74746f] [&>li]:mb-1">
        <li>Dots: bias-free spatial score of each layer</li>
        <li>Orange: each encoder’s best layer</li>
        <li>Shaded: up to 3.9 points below it, the larger reseed swing</li>
        <li>Lead: how far the best layer beat the next one, in points</li>
      </ul>
    </div>
  );
}

export default function LateNotLastPage() {
  return (
    <div className={`mn ${instrumentSans.variable} min-h-screen`}>
      <article className="mx-auto max-w-[1000px] px-[clamp(20px,5vw,48px)] pb-[120px] text-base leading-[normal]">
        <header className="pt-20 pb-16">
          <h1 className="max-w-[900px] text-[clamp(40px,5.4vw,76px)] leading-[1.04] font-medium tracking-[-0.035em]">Late ≠ last</h1>
          <p className="mt-[18px] text-[19px] leading-[1.55] text-[#5c5c58]">
            I trained 24 small VLMs, identical except for which encoder layer each reads. General questions peaked late, but the final layer won in only half and finished worst in two. Spatial pointed mid-network, but on a benchmark that barely needed the image.
          </p>
        </header>

        <Row>
          <H2>Two questions, two layers</H2>
          <P>
            In{" "}
            <Link href="/blog/vision-tower-bench" className="mn-link">
              Vision Tower Bench
            </Link>
            , a linear probe for recognition (ImageNet-100) peaked at the last layer of all six encoders I tested, and a probe for geometry (surface normals) peaked in the middle.
          </P>
          <P>
            Most VLMs still read one layer for every question, usually near the end. <ExternalLink href="https://arxiv.org/abs/2304.08485">LLaVA</ExternalLink> took the second-to-last layer of CLIP, and the habit stuck. Others work around the choice: <ExternalLink href="https://arxiv.org/abs/2405.13800">Dense Connector</ExternalLink> feeds in several layers at once, and{" "}
            <ExternalLink href="https://arxiv.org/abs/2504.13181">Perception Encoder</ExternalLink> retrains its encoder to bring its best mid-network features to the end.
          </P>
          <PipelineFigure />
        </Row>

        <Row>
          <H2>The bet</H2>
          <div className="mb-6 rounded-[14px] bg-white px-6 py-[22px] shadow-[0_0_0_1px_rgba(0,0,0,0.08)]">
            <Cap className="mb-2">Hypothesis</Cap>
            <div className="text-[21px] leading-[1.45] font-medium tracking-[-0.01em]">Within each encoder, spatial VQA follows the geometry probe’s peak, a middle layer, while general VQA follows the recognition probe’s peak, the final layer.</div>
          </div>
          <P>To test it, I picked four layers per encoder where the two probes disagree, and trained a small VLM on each.</P>
          <P>
            I scored each model on <ExternalLink href="https://arxiv.org/abs/1902.09506">GQA</ExternalLink>, which asks general questions (“what color is the car on the left?”), and on <ExternalLink href="https://arxiv.org/abs/2406.16860">CV-Bench</ExternalLink> spatial, which asks two-option questions about depth and position, where guessing scores 0.50. Each encoder is compared only with itself, since a stronger encoder scores higher at every layer.
          </P>
          <LayerStrips />
          <Cap className="mt-2.5 flex flex-wrap gap-4">
            <span>
              <span style={{ color: BLUE }}>●</span> recognition peak
            </span>
            <span>
              <span style={{ color: ORANGE }}>●</span> geometry peak
            </span>
            <span>Labels: where each benchmark scored best.</span>
          </Cap>
        </Row>

        <Row>
          <H2>General VQA peaks late, but not always last</H2>
          <P>In all six encoders, the best GQA layer was in the last fifth of the network, and across all 24 models the recognition probe tracked GQA closely.</P>
          <div className="my-7 flex flex-wrap items-start gap-7">
            <div className="min-w-0 flex-[1_1_380px]">
              <GqaScatter />
              <Cap>r = +0.70, p &lt; 0.001. Orange: the two final layers that scored worst on GQA.</Cap>
            </div>
            <div className="min-w-0 flex-[1_1_440px] overflow-x-auto">
              <Table
                minWidth={420}
                head={[
                  { label: "Encoder", width: "32%" },
                  { label: "Recognition peak", width: "18%" },
                  { label: "Best GQA", width: "16%" },
                  { label: "At peak", width: "17%", right: true },
                  { label: "At best", width: "17%", right: true },
                ]}
              >
                {GQA_ROWS.map((r) => (
                  <tr key={r.name}>
                    <RowHead>{r.name}</RowHead>
                    <Td>{r.peak}</Td>
                    <Td className={r.best === r.peak ? "font-semibold text-[#2563eb]" : ""}>{r.best}</Td>
                    <Td right className={r.worst ? "font-semibold text-[#c2410c]" : ""}>
                      {r.atPeak}
                    </Td>
                    <Td right>{r.atBest}</Td>
                  </tr>
                ))}
              </Table>
            </div>
          </div>
          <P>
            But the “final layer” part of my hypothesis was wrong. GQA peaked at the final layer in only three of six encoders. In GLM 5.3 Flash and Nemotron 3.5 Super, the final layer was the worst of the four, about 10 points below the best, even though its probe score was within a point of the layer before it. The probe can tell late layers from early ones. It can’t tell you which late layer to use.
          </P>
        </Row>

        <Row>
          <H2>Spatial VQA peaked where geometry did, but the evidence can’t back it up</H2>
          <P>In five of six encoders, the best spatial layer was the same middle layer the geometry probe picked, and in every encoder general and spatial questions peaked at different layers.</P>
        </Row>

        <Sub kicker="Problem 1 of 3" title="The benchmark barely needed the image">
          <P>I scored one model twice, once with real images and once with every image replaced by a black square. The model was answering “A” 73% of the time, whatever it saw.</P>
          <div className="my-[26px] flex flex-wrap gap-3.5">
            {BLACK_IMAGE.map((card) => (
              <div key={card.title} className="flex-[1_1_240px] bg-white p-5 text-[13.5px] shadow-[0_0_0_1px_rgba(0,0,0,0.06)]">
                <div className="mb-3.5 text-sm font-semibold">{card.title}</div>
                <div className="mb-2">
                  <Bar label="Real" value={card.real.toFixed(3)} width={pct((card.real / 0.6) * 100)} color={card.color} labelWidth={50} valueWidth={42} bold />
                </div>
                <Bar label="Black" value={card.black.toFixed(3)} width={pct((card.black / 0.6) * 100)} color="#141414" labelWidth={50} valueWidth={42} bold />
              </div>
            ))}
          </div>
          <Cap className="-mt-3.5 mb-[26px]">DINOv3 L24, original scoring.</Cap>
          <P>The spatial match above uses a bias-free score: each question is asked with its options in both orders, the log-probabilities for each option are summed across the two, and the higher total wins, so a fixed lean toward “A” cancels out.</P>
          <LeanDemo />
          <P>With the original scoring, the match drops to one of six. Even bias-free, the best spatial score (0.605) is only 6 points above the black-image score under the same scoring (0.545, from the one model I checked).</P>
        </Sub>

        <Sub kicker="Problem 2 of 3" title="The differences are inside the noise">
          <P>I trained two of the models a second time with a different seed. On spatial questions, changing the seed moved scores about as much as changing the layer. One of them also moved 8 points on GQA, so even the general half rests on one seed per layer.</P>
          <NoiseZones />
        </Sub>

        <Sub kicker="Problem 3 of 3" title="Recognition predicts spatial scores better">
          <P>Across all 24 models, the recognition probe predicts bias-free spatial scores better than the geometry probe does. Early layers score low on everything, which alone could produce that correlation. The peaks say spatial questions want a middle layer; the correlations don’t back it up.</P>
          <div className="mt-[22px] overflow-x-auto">
            <Table
              minWidth={460}
              head={[
                { label: "Probe → benchmark", width: "52%" },
                { label: "r", width: "16%", right: true },
                { label: "p", width: "16%", right: true },
                { label: "Peak match", width: "16%", right: true },
              ]}
            >
              {CORRELATIONS.map((c) => (
                <tr key={c.pair}>
                  <RowHead>{c.pair}</RowHead>
                  <Td right className="font-semibold">
                    <span style={{ color: c.color }}>{c.r}</span>
                  </Td>
                  <Td right>{c.p}</Td>
                  <Td right>{c.match}</Td>
                </tr>
              ))}
            </Table>
          </div>
          <Cap>Within-encoder Pearson r across 24 models.</Cap>
        </Sub>

        <Row>
          <H2>Takeaways</H2>
          <ol className="flex flex-col gap-3.5">
            {TAKEAWAYS.map((takeaway, i) => (
              <li key={takeaway} className="flex items-start gap-3.5 text-[17.5px] leading-[1.65] text-[#2b2b29]">
                <span aria-hidden="true" className="inline-flex size-7 flex-none items-center justify-center rounded-full border-[1.5px] border-[#141414] text-[13.5px] leading-none font-semibold text-[#141414]">
                  {i + 1}
                </span>
                <span className="pt-px">{takeaway}</span>
              </li>
            ))}
          </ol>
        </Row>

        <footer className="flex flex-wrap gap-12 border-t border-[#e6e6e3] pt-7 text-[13.5px] leading-[1.65] text-[#74746f]">
          <div className="flex-[1_1_300px]">
            <div className="mb-1.5 font-semibold text-[#141414]">How the runs were set up</div>
            <p>
              The encoders and <ExternalLink href="https://arxiv.org/abs/2505.09388">Qwen3-4B-Instruct-2507</ExternalLink> stay frozen, and only the projector trains, for one pass over 50k samples. Every layer was trained with seed 42, and two models again with seed 101, for 26 runs of about an hour each on one GPU.
            </p>
          </div>
          <div className="flex-[1_1_400px]">
            <div className="mb-1.5 font-semibold text-[#141414]">References</div>
            <ol className="list-decimal pl-5 [&>li]:mb-1">
              <li>I. Peter. Vision Tower Bench. 2026.</li>
              <li>
                H. Liu et al. Visual Instruction Tuning. <em>NeurIPS</em> 2023.
              </li>
              <li>
                H. Yao et al. Dense Connector for MLLMs. <em>NeurIPS</em> 2024.
              </li>
              <li>D. Bolya et al. Perception Encoder. arXiv:2504.13181, 2025.</li>
              <li>
                D. A. Hudson and C. D. Manning. GQA: A New Dataset for Real-World Visual Reasoning and Compositional Question Answering. <em>CVPR</em> 2019.
              </li>
              <li>
                S. Tong et al. Cambrian-1. <em>NeurIPS</em> 2024.
              </li>
              <li>A. Yang et al. Qwen3 Technical Report. arXiv:2505.09388, 2025.</li>
            </ol>
          </div>
        </footer>
      </article>
    </div>
  );
}
