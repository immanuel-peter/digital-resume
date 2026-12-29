import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { familjenGrotesk } from "../../fonts";
import Citation from "./components/Citation";
import Contents from "./components/Contents";
import DataTable from "./components/DataTable";
import DecoderStage from "./components/DecoderStage";
import { PostProvider } from "./components/ModelContext";
import ModelPicker from "./components/ModelPicker";
import NemotronChart from "./components/NemotronChart";
import PairChart from "./components/PairChart";
import PruningCharts from "./components/PruningCharts";
import RecognitionChart from "./components/RecognitionChart";
import { CountCharts, ScalingCharts } from "./components/ScalingCharts";
import SpatialCharts from "./components/SpatialCharts";
import { HAIR, WHERE_LIT } from "./data";
import { REFERENCES } from "./references";
import "./post.css";

export const metadata: Metadata = {
  title: "Past the Projector",
  description: "It learns the word, but forgets where it is",
};

function A({ href, children }: { href: string; children: ReactNode }) {
  return href.startsWith("/") ? (
    <Link href={href}>{children}</Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function Section({ id, number, title, children }: { id: string; number: string; title: string; children: ReactNode }) {
  return (
    <section className="f" id={id} aria-labelledby={`h-${id}`}>
      <h2 id={`h-${id}`}>
        <span className="no">{number}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function PhotoSymbols() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <symbol id="photo" viewBox="0 0 320 320" preserveAspectRatio="xMidYMid slice">
        <rect width="320" height="320" fill="#cfe1e9" />
        <rect y="0" width="320" height="196" fill="#b9d3de" />
        <rect x="28" y="22" width="92" height="104" fill="#eef7fa" />
        <path d="M74 22v104M28 74h92" stroke="#8fb4c4" strokeWidth="5" />
        <rect x="28" y="22" width="92" height="104" fill="none" stroke="#8fb4c4" strokeWidth="7" />
        <path d="M232 196V96h52v100M232 128h52M232 156h52" fill="none" stroke="#6f9bae" strokeWidth="8" />
        <path d="M0 196h320v124H0z" fill="#5f93a8" />
        <path d="M0 196h320M0 218h320M0 252h320M0 300h320" stroke="#4d8197" strokeWidth="2.5" />
        <path d="M120 196 60 320M200 196l60 124M160 196v124M40 196-90 320M280 196l130 124" stroke="#4d8197" strokeWidth="2.5" />
        <ellipse cx="166" cy="272" rx="92" ry="14" fill="#2f6073" opacity=".55" />
        <path d="M88 206C52 170 34 204 54 236c10 16 26 22 44 22" fill="none" stroke="#1d4c5e" strokeWidth="13" strokeLinecap="round" />
        <path d="M222 236c30-4 30-52 62-64l-12-10c-34 6-36 34-58 40z" fill="#1d4c5e" />
        <path d="M82 218c0-46 34-66 76-66s76 20 76 66c0 36-26 56-76 56s-76-20-76-56z" fill="#2b6b83" />
        <path d="M98 214c2-28 20-42 44-46" fill="none" stroke="#a9d0de" strokeWidth="8" strokeLinecap="round" />
        <path d="M112 158c4-20 24-28 46-28s42 8 46 28z" fill="#1d4c5e" />
        <circle cx="158" cy="122" r="11" fill="#2b6b83" />
      </symbol>
      <symbol id="photo2" viewBox="0 0 320 320" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(334 -24) scale(-1.08 1.08)">
          <use href="#photo" width="320" height="320" />
        </g>
      </symbol>
    </svg>
  );
}

export default function PastTheProjectorPage() {
  return (
    <div data-hide-nav className={`ptp ${familjenGrotesk.variable}`}>
      <PhotoSymbols />
      <PostProvider>
        <header className="hero" id="top">
          <div className="wrap">
            <div id="intro">
              <h1>Past the Projector</h1>
              <p className="stand">A model can tell you there's a teapot in a photograph. But does it still know where the handle is, how far away it sits, or which way the spout points?</p>
              <p className="stand">I wanted to see how that understanding changes as an image makes its way through an LLM.</p>
            </div>
            <p className="links">
              <A href="https://github.com/immanuel-peter/vision-decoder-probe">Code</A>
            </p>
          </div>
        </header>
        <ModelPicker />
        <div className="hero lab">
          <div className="wrap">
            <DecoderStage />
          </div>
        </div>
        <div className="wrap layout">
          <Contents />
          <main>
            <Section id="setup" number="01" title="What happens to an image inside the decoder?">
              <div className="text">
                <p>A vision-language model turns an image into tokens, projects them into its language model's space, and processes them alongside text.</p>
                <p>
                  <A href="/blog/vision-tower-bench">Vision Tower Bench</A> stopped at the projector. This time, I followed the image tokens through eight depths of the decoder. At each one, I measured how well objects, geometry, and matching points can still be recovered, compared with the same model's projector. For objects and geometry, I train a probe — a small readout that sees only the frozen image tokens. For matching, I compare the tokens directly. A higher score means the information is easier to read off, not that the model uses it.
                </p>
              </div>
              <details className="sheet setup">
                <summary>Experimental setup</summary>
                <h3 className="st">The eight models</h3>
                <DataTable id="models" />
                <div className="notes">
                  <p>
                    <b>Protocol.</b> I run a single BF16 prefill and generate zero tokens unless stated. Image tokens sit after a fixed prefix and before any user text, so their decoder states can't depend on a prompt. I report every score as a change from the same model's projector.
                  </p>
                  <p>
                    <b>Naming.</b> I pool image tokens to a 4 × 4 grid, standardize channels, reduce to 512 dimensions with a matched PCA, and train an attention readout. ImageNet-100 gives 9,100 training photos, which is 91 per class. The scarce-label version uses 1% of them, which is one per class.
                  </p>
                  <p>
                    <b>Hidden photo.</b> The readout trains on clean photos only and then reads photos with half the area hidden. This test, name scoring, and pruning use 300 test images.
                  </p>
                  <p>
                    <b>Depth and normals.</b> I use DIODE and KITTI. A multiscale head reads unpooled tokens after the same 512-dimension PCA. Depth scores are the share of pixels within 25% of the true distance. Normals are the mean angle error, so lower is better.
                  </p>
                  <p>
                    <b>Matching.</b> Matching in the style of <A href="https://arxiv.org/abs/2404.08636">Probe3D</A> needs no training. I score recall within 2 cm on NAVI (555 pairs), recall within 10 px on ScanNet (1,500 pairs), and PCK@0.1 on SPair-71k (3,408 scored pairs).
                  </p>
                  <p>
                    <b>Intervals.</b> Trained probes average 3 seeds. Intervals are 95% paired bootstraps with 10,000 resamples over test images or pairs. "Clearly" better or worse means the interval excludes zero. The intervals cover image resampling, not the noise of training a probe.
                  </p>
                  <p>
                    <b>Depths.</b> I round each of the 8 relative depths to the nearest whole layer, so 12.5% is 11.5% in a 52-layer decoder.
                  </p>
                  <p>
                    <b>Channel scaling.</b> I evaluated all six spatial tasks on both raw and channel-standardized features to measure how sensitive the results are to differences in feature scale.
                  </p>
                  <p>
                    <b>Probe selectivity.</b> A probe score is not model knowledge. I matched probe capacity, but I ran no control task of the kind <A href="https://arxiv.org/abs/1909.03368">Hewitt and Liang</A> propose, so selectivity is untested.
                  </p>
                  <p>
                    <b>Name scoring.</b> I append "This is a photo of a" to the photo and score 100 class names by first token or by summed log-probability. Raw summed log-probability can misrank names, because <A href="https://arxiv.org/abs/2104.08315">different wordings of one answer compete for probability</A>.
                  </p>
                  <p>
                    <b>Pruning.</b> Dropped tokens never enter prefill, and kept tokens hold their original positions. I measured recognition only. Pruning likely does more spatial damage than my test shows, since <A href="https://arxiv.org/abs/2412.13180">Endo et al.</A> found localization suffering where other benchmarks looked fine.
                  </p>
                  <p>
                    <b>Tower design.</b> The three Nemotrons use <A href="https://arxiv.org/abs/2601.17237">C-RADIOv4-H</A>. My comparison of them covers one occlusion rate, 50%.
                  </p>
                  <p>
                    <b>BF16 and causality.</b> <A href="https://arxiv.org/abs/2506.09501">Rounding in BF16</A> can change results from run to run. Four models fail my causal-invariance check in BF16, and follow-ups point to rounding instead of a leak from later tokens.
                  </p>
                  <ul>
                    <li>
                      Nemotron&nbsp;3 Omni: the largest leak over the first 13 layers is about 10 in BF16, <span className="nb">1e-5</span> in float32, and exactly 0 in float64.
                    </li>
                    <li>
                      Nemotron&nbsp;3.5 Bolt: the last-layer gap, relative to the norm of the image tokens, falls from 0.19 in BF16 to <span className="nb">6e-6</span> in float32.
                    </li>
                    <li>
                      Nemotron&nbsp;3.5 Super: the same gap is 0.63 in BF16, 0.45 in float32, and <span className="nb">2e-5</span> in float32 without the fused GPU kernels.
                    </li>
                    <li>
                      Qwen4: the same gap is 0.43 in BF16, 0.20 in float32, and <span className="nb">9e-4</span> in float32 with expert choices held fixed. Rounding flips nearly tied expert choices, which magnifies the gap.
                    </li>
                  </ul>
                  <p>
                    <b>Gemma 4.</b> My harness gives its image tokens a block-level vision mask, so I don't claim that all eight models are purely causal within an image.
                  </p>
                  <p>
                    <b>Image size.</b> Inkling&nbsp;2 Mini saw 640 px images. The others saw 448 px.
                  </p>
                </div>
              </details>
            </Section>
            <Section id="spatial" number="02" title="Spatial detail fades while recognition holds up">
              <div className="text">
                <p>I ran six spatial tests on each model, covering depth, surface angles, and point matching. From three quarters of the way through the decoder, all 48 comparisons sit clearly below the projector.</p>
                <p>That means the detail is no longer linearly readable from late image tokens. It may not be lost to the model, because text tokens may have read it at an earlier layer.</p>
                <p>Naming depends on the labels. When the probe learns from one photo per class, 6 of the 8 models finish above their projector. With 91 photos per class, no model moves more than 4 points in either direction.</p>
              </div>
              <figure className="sheet">
                <SpatialCharts />
                <figcaption>
                  <b>Figure 1.</b> Changes relative to the projector, with positive values indicating improvement. Shading shows 95% confidence intervals or the range of dataset medians in the summary view.
                </figcaption>
                <details className="nums">
                  <summary>Show the numbers</summary>
                  <DataTable id="lastLayer" />
                  <DataTable id="byDepth" />
                  <DataTable id="medians" />
                </details>
              </figure>
              <div className="text">
                <p>The path down isn't steady. Halfway through its decoder, Muse Glimmer is 7.6 points better than its projector at matching parts across a category (SPair-71k). By the last layer it is 11.2 points worse.</p>
                <p>Rescaling the features changes when the decline appears to begin. By three quarters through the decoder, every spatial comparison sits below the projector under either measurement.</p>
              </div>
              <figure className="sheet">
                <CountCharts />
                <div className="key below">
                  <span className="where">
                    <i />
                    Clearly worse
                  </span>
                  <span>
                    <i style={{ background: HAIR }} />
                    Unclear
                  </span>
                  <span>
                    <i style={{ background: WHERE_LIT }} />
                    Clearly better
                  </span>
                </div>
                <figcaption>
                  <b>Figure 2.</b> Six spatial tests on eight models, counted at each decoder depth.
                </figcaption>
                <details className="nums">
                  <summary>Show the numbers</summary>
                  <ScalingCharts />
                  <DataTable id="spatialCounts" />
                  <DataTable id="channelScaling" />
                </details>
              </figure>
            </Section>
            <Section id="tower-design" number="03" title="The Nemotrons shrink their gap">
              <div className="text">
                <p>Three Nemotron models share a vision tower design, but not its weights. With half the image hidden, their naming scores differ considerably at the projector. By the final layer, the gap has almost disappeared. However, this is one tower design and one test, so I read it as a clue about decoders and not a rule.</p>
              </div>
              <figure className="sheet">
                <NemotronChart />
                <figcaption>
                  <b>Figure 3.</b> The three Nemotrons have the same tower design and different weights.
                </figcaption>
                <details className="nums">
                  <summary>Show the numbers</summary>
                  <DataTable id="occlusion" />
                </details>
              </figure>
            </Section>
            <Section id="two-photos" number="04" title="Seeing two images together often makes matching harder">
              <div className="text">
                <p>Put two views of a scene in one context and the model can compare them directly, so matching should get easier. It usually gets harder. Across three datasets, eight depths and both photo orders, sharing a context made matching clearly worse in 280 of 384 comparisons and clearly better in 44.</p>
                <p>I can't yet blame interference between the images. In a shared context, the second image also sits later in the sequence. Swapping the order shows how much order matters, but it doesn't fully separate position from interaction.</p>
              </div>
              <figure className="sheet">
                <PairChart />
                <figcaption>
                  <b>Figure 4.</b> Above zero, sharing a context helped. The band is the selected model's 95% interval. The photos are illustrations.
                </figcaption>
                <details className="nums">
                  <summary>Show the numbers</summary>
                  <DataTable id="contextCounts" />
                  <DataTable id="contextNavi" />
                  <DataTable id="contextScannet" />
                  <DataTable id="contextSpair" />
                </details>
              </figure>
            </Section>
            <Section id="says-knows" number="05" title="How much a model recognizes depends on how you ask">
              <div className="text">
                <p>Show Inkling&nbsp;2 Mini a clear photo and have it complete "This is a photo of a". Scored on the first token of the class name, it is right 3% of the time. Scored on the full name, it is right 43% of the time. A probe trained on its last-layer image tokens reaches 86%.</p>
                <p>The first two bars rank the same 100 class names as possible answers, by their first token or by the whole name. The third skips the answer and reads the image tokens directly. The probe scores highest in all eight models, and it still does when part of the photo is hidden.</p>
              </div>
              <figure className="sheet">
                <RecognitionChart />
                <figcaption>
                  <b>Figure 5.</b> The probe was trained on these classes and the model answers cold, so some gap is expected.
                </figcaption>
                <details className="nums">
                  <summary>Show the numbers</summary>
                  <DataTable id="scoring" />
                </details>
              </figure>
            </Section>
            <Section id="pruning" number="06" title="What happens when I remove 75% of the image tokens?">
              <div className="text">
                <p>Some models barely notice. Keep an even grid of one quarter of the image tokens, and Nemotron&nbsp;3 Omni and Muse Glimmer each lose less than 2 points of first-token accuracy.</p>
                <p>Qwen3.8 is stranger. On the same grid, its top next word stays the same on 88% of images, yet its first-token accuracy falls from 32.3% to 15.3%.</p>
                <p>Both can be true because the two readouts use different candidates. The top word comes from the whole vocabulary, while accuracy ranks only the first tokens of 100 class names. Gemma&nbsp;4 goes the other way. Its top word changes on 70% of images, yet it loses only 3.3 points, from a base of 11.0%.</p>
              </div>
              <figure className="sheet">
                <PruningCharts />
                <figcaption>
                  <b>Figure 6.</b> I tested visual token pruning on five of the eight models.
                </figcaption>
                <details className="nums">
                  <summary>Show the numbers</summary>
                  <DataTable id="pruning" />
                </details>
                <details className="nums">
                  <summary>Does redundancy predict tolerance?</summary>
                  <div className="notes">
                    <p>
                      Redundancy does not explain who tolerates pruning. <A href="https://arxiv.org/abs/2210.02885">Normalized effective rank</A> measures how evenly the image tokens spread across directions. Nemotron&nbsp;3 Omni and Qwen3.8 tie on it at 0.46, yet on the even grid at 25% kept, Qwen's prediction shift (KL) is 16 times Omni's.
                    </p>
                  </div>
                  <DataTable id="redundancy" />
                </details>
              </figure>
            </Section>
            <Section id="discussion" number="07" title="Conclusion">
              <div className="text">
                <h3>Takeaways</h3>
                <ul className="open">
                  <li>Past the projector, these decoders keep what an image shows while spatial detail gets harder to read from its tokens.</li>
                  <li>All 48 spatial comparisons finish below the projector.</li>
                  <li>Naming clear photos improves mainly when labels are scarce.</li>
                  <li>A second image in the same context usually hurts matching.</li>
                  <li>How much a model seems to recognize, or to lose when tokens are removed, depends on how you score it.</li>
                </ul>
                <h3>Unanswered questions</h3>
                <ul className="open">
                  <li>Does late spatial loss ever cost a generated answer, and on which tasks?</li>
                  <li>Does matching fall because of where the second image sits, or because the images interact?</li>
                  <li>What predicts pruning tolerance if effective rank doesn't?</li>
                </ul>
                <h3>Related works</h3>
                <p>
                  This post continues <A href="/blog/vision-tower-bench">Vision Tower Bench</A>, which ran the same probes on 27 frozen towers. The closest study is <A href="https://arxiv.org/abs/2612.06676">ProbeBench</A>, which probes the encoder, the projector and roughly 25, 50 and 75% of the decoder in four 7–8B models. Other work reports different trends. <A href="https://arxiv.org/abs/2506.08008">Fu et al.</A> found no significant degradation through the LLM apart from final-layer drops, and <A href="https://arxiv.org/abs/2603.17228">Wu et al.</A> saw segmentation drop at the adapter and then recover. I extend this to models from 26B to 120B and to the final layer, with paired intervals against each model's own projector. I also vary label budgets, occlusion, shared contexts, and pruning.
                </p>
              </div>
            </Section>
            <section className="f" id="reading" aria-labelledby="h-reading">
              <details className="more">
                <summary>
                  <h2 id="h-reading">Further reading</h2>
                </summary>
                <ol className="refs">
                  {REFERENCES.map((r) => (
                    <li key={r.href}>
                      {r.authors} <i>{r.title}</i> {r.venue} <A href={r.href}>{r.label}</A>
                    </li>
                  ))}
                </ol>
              </details>
            </section>

            <Citation />
          </main>
        </div>
      </PostProvider>
    </div>
  );
}
