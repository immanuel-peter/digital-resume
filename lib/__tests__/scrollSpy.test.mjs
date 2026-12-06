import assert from "node:assert/strict";
import test from "node:test";
import { computeScrollSpyState } from "../scrollSpy.ts";

test("clamps progress to [0, 1] and handles non-scrollable pages", () => {
  const shortPage = computeScrollSpyState({
    sectionIds: ["work", "education"],
    sectionTops: [100, 300],
    scrollTop: 0,
    scrollHeight: 800,
    clientHeight: 900,
    topOffset: 240,
    bottomTolerance: 4,
  });
  assert.equal(shortPage.progress, 0);
  assert.equal(shortPage.activeId, "work");

  const overscrolled = computeScrollSpyState({
    sectionIds: ["work", "education"],
    sectionTops: [-500, 50],
    scrollTop: 1500,
    scrollHeight: 2000,
    clientHeight: 1000,
    topOffset: 240,
    bottomTolerance: 4,
  });
  assert.equal(overscrolled.progress, 1);
  assert.equal(overscrolled.activeId, "education");
});

test("picks the last section whose top has crossed topOffset", () => {
  const mid = computeScrollSpyState({
    sectionIds: ["work", "experience", "oss", "education"],
    sectionTops: [-600, 120, 480, 900],
    scrollTop: 700,
    scrollHeight: 3000,
    clientHeight: 1000,
    topOffset: 240,
    bottomTolerance: 4,
  });
  assert.equal(mid.activeId, "experience");
  assert.equal(mid.progress, 0.35);
});

test("activates the final section at page bottom even if it stays below topOffset (PR #25 regression)", () => {
  const atBottom = computeScrollSpyState({
    sectionIds: ["why", "explorer", "changelog"],
    sectionTops: [-2200, -100, 520],
    scrollTop: 1998,
    scrollHeight: 3000,
    clientHeight: 1000,
    topOffset: 140,
    bottomTolerance: 2,
  });
  assert.equal(atBottom.activeId, "changelog");
});
