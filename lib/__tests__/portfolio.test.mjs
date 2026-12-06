import assert from "node:assert/strict";
import test from "node:test";
import {
  VTB_DEFAULT_VERSION,
  getVTBVersion,
} from "../../app/blog/vision-tower-bench/versions.ts";
import { renderBiography } from "../biography.ts";
import { formatHuggingFaceSummary } from "../huggingface.ts";
import {
  GITHUB_STATS_URL,
  PRIMARY_LINKS_DATA,
  PROFILE_LINKS_DATA,
  absoluteSiteUrl,
} from "../links.ts";
import {
  ALL_PROJECTS,
  EXPERIENCES,
  OPEN_SOURCE,
  VTB_TOWER_COUNTS,
} from "../portfolio.ts";
import { renderProfileMarkdown } from "../profile.ts";

test("profile markdown and biography derive every project, link, and PR from portfolio data", () => {
  const hfSummary = formatHuggingFaceSummary({
    datasets: 1200,
    models: 3400,
    total: 4600,
  });
  const profile = renderProfileMarkdown(hfSummary);
  const bio = renderBiography(hfSummary);

  assert.ok(!profile.includes("{{huggingface}}"));
  assert.ok(!bio.includes("{{huggingface}}"));
  assert.ok(profile.includes(hfSummary));
  assert.ok(bio.includes(hfSummary));
  assert.ok(profile.includes(GITHUB_STATS_URL));
  assert.ok(bio.includes(GITHUB_STATS_URL));

  for (const link of [...PRIMARY_LINKS_DATA, ...PROFILE_LINKS_DATA]) {
    const expected = link.href.startsWith("mailto:")
      ? link.href.slice("mailto:".length)
      : absoluteSiteUrl(link.href);
    assert.ok(profile.includes(expected), `profile missing link ${expected}`);
    assert.ok(bio.includes(expected), `biography missing link ${expected}`);
  }

  for (const project of ALL_PROJECTS) {
    assert.ok(profile.includes(project.title), `profile missing ${project.title}`);
    assert.ok(bio.includes(project.title), `biography missing ${project.title}`);
    for (const link of project.links) {
      const url = absoluteSiteUrl(link.href);
      assert.ok(profile.includes(url), `profile missing project link ${url}`);
      assert.ok(bio.includes(url), `biography missing project link ${url}`);
    }
  }

  for (const exp of EXPERIENCES) {
    for (const bullet of [...exp.highlights, ...exp.more]) {
      assert.ok(profile.includes(bullet), `profile missing experience bullet`);
      assert.ok(bio.includes(bullet), `biography missing experience bullet`);
    }
  }

  for (const oss of OPEN_SOURCE) {
    for (const change of oss.changes) {
      for (const pr of change.prs) {
        assert.ok(profile.includes(pr.url), `profile missing PR ${pr.url}`);
        assert.ok(bio.includes(pr.url), `biography missing PR ${pr.url}`);
      }
    }
  }
});

test("Vision Tower Bench counts and collection link match default report version", () => {
  const defaultVtb = getVTBVersion(VTB_DEFAULT_VERSION);
  assert.equal(VTB_TOWER_COUNTS.total, defaultVtb.rows.length);
  assert.equal(
    VTB_TOWER_COUNTS.standalone + VTB_TOWER_COUNTS.extracted,
    defaultVtb.rows.length,
  );

  const towersLink = defaultVtb.links.find((link) => link.label === "Towers");
  assert.ok(towersLink);

  const profile = renderProfileMarkdown("placeholder");
  const bio = renderBiography("placeholder");
  assert.ok(profile.includes(towersLink.href));
  assert.ok(bio.includes(towersLink.href));
});

test("Hugging Face fallback copy remains grammatical when downloads fetch fails", () => {
  const fallback = formatHuggingFaceSummary(null);
  assert.match(fallback, /downloads across datasets and models/);
  assert.ok(!fallback.includes("{{huggingface}}"));

  const profile = renderProfileMarkdown(fallback);
  assert.ok(profile.includes(`- **Hugging Face:** ${fallback}`));
});
