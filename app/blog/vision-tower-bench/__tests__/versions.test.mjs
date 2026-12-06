import assert from "node:assert/strict";
import test from "node:test";
import {
  POSTPLAN_ASSETS,
  VTB_DEFAULT_VERSION,
  VTB_VERSIONS,
  getVTBVersion,
  overrideTower,
  parseMatrixRow,
} from "../versions.ts";

const VALID_TONES = new Set(["pos", "neg", "unres"]);

function collectMatrices(version) {
  const matrices = [];
  for (const result of version.results) {
    if (result.matrix) matrices.push(result.matrix);
    for (const block of result.blocks ?? []) {
      if ("matrix" in block) matrices.push(block.matrix);
    }
  }
  return matrices;
}

test("version registry has unique IDs and resolves default safely", () => {
  const ids = VTB_VERSIONS.map((v) => v.id);
  assert.equal(new Set(ids).size, ids.length, "Duplicate VTB version IDs");
  assert.ok(ids.includes(VTB_DEFAULT_VERSION));
  assert.equal(getVTBVersion(undefined).id, VTB_DEFAULT_VERSION);
  assert.equal(getVTBVersion("nonexistent").id, VTB_DEFAULT_VERSION);
  for (const id of ids) {
    assert.equal(getVTBVersion(id).id, id);
  }
});

test("every version satisfies capability table, matrix, anchor, and explorer invariants", () => {
  for (const version of VTB_VERSIONS) {
    const towerNames = version.rows.map((r) => r.tower);
    assert.equal(
      new Set(towerNames).size,
      towerNames.length,
      `${version.id}: duplicate capability row tower names`,
    );
    for (const row of version.rows) {
      assert.equal(
        row.cells.length,
        6,
        `${version.id}: row "${row.tower}" must have 6 cells`,
      );
    }

    const resultIds = new Set(version.results.map((r) => r.id));
    assert.equal(
      resultIds.size,
      version.results.length,
      `${version.id}: duplicate result IDs`,
    );
    for (const card of version.findingCards) {
      assert.ok(
        card.href.startsWith("#"),
        `${version.id}: finding card "${card.n}" href must be an anchor`,
      );
      assert.ok(
        resultIds.has(card.href.slice(1)),
        `${version.id}: finding card "${card.n}" points to missing ${card.href}`,
      );
    }

    for (const result of version.results) {
      assert.ok(
        !(result.blocks && (result.figure || result.matrix)),
        `${version.id}/${result.id}: cannot mix legacy figure/matrix with blocks`,
      );
    }

    for (const matrix of collectMatrices(version)) {
      const groupedSpan = matrix.groups.reduce((sum, g) => sum + g.span, 0);
      assert.ok(
        groupedSpan <= matrix.columns.length,
        `${version.id}/${matrix.label}: group spans (${groupedSpan}) exceed columns (${matrix.columns.length})`,
      );
      for (const row of matrix.rows) {
        assert.equal(
          row.cells.length,
          matrix.columns.length,
          `${version.id}/${matrix.label}: row "${row.name}" has ${row.cells.length} cells, expected ${matrix.columns.length}`,
        );
        for (const cell of row.cells) {
          assert.ok(
            VALID_TONES.has(cell.tone),
            `${version.id}/${matrix.label}: invalid tone "${cell.tone}" in "${row.name}"`,
          );
          assert.ok(
            cell.value.length > 0,
            `${version.id}/${matrix.label}: empty cell value in "${row.name}"`,
          );
        }
      }
    }

    const explorerKeys = version.explorerTowers.map((t) => t.key);
    assert.equal(
      new Set(explorerKeys).size,
      explorerKeys.length,
      `${version.id}: duplicate explorer tower keys`,
    );
    assert.ok(
      explorerKeys.includes(version.defaultTower),
      `${version.id}: defaultTower "${version.defaultTower}" missing from explorerTowers`,
    );
  }
});

test("every POSTPLAN_ASSETS entry is referenced", () => {
  const used = new Set([POSTPLAN_ASSETS.explorerSource]);
  for (const version of VTB_VERSIONS) {
    used.add(version.fig1.src);
    for (const tower of version.explorerTowers) used.add(tower.plateSrc);
    for (const result of version.results) {
      if (result.figure) used.add(result.figure.src);
      for (const block of result.blocks ?? []) {
        if ("figure" in block) used.add(block.figure.src);
      }
    }
  }
  for (const [key, url] of Object.entries(POSTPLAN_ASSETS)) {
    assert.ok(used.has(url), `Unused POSTPLAN_ASSETS entry: ${key}`);
  }
});

test("builders reject mistyped explorer tower keys and invalid matrix tones", () => {
  assert.throws(
    () => overrideTower(VTB_VERSIONS[0], "nonexistent_tower", {}),
    /not found/,
  );
  assert.throws(
    () => parseMatrixRow("Broken", "p+0.01 x+0.02"),
    /Invalid matrix cell/,
  );
  assert.throws(
    () => parseMatrixRow("Broken", "p"),
    /Invalid matrix cell/,
  );
});
