import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import {
  DEPENDENCIES,
  auditDependencies,
  buildInstallCommand,
} from "./check-dependencies.mjs";

test("reports a missing public dependency with its canonical install command", async () => {
  const root = await mkdtemp(join(tmpdir(), "landing-dependencies-"));

  try {
    const report = await auditDependencies({
      roots: [root],
      dependencies: [DEPENDENCIES.find(({ name }) => name === "revenue-centric-design")],
    });

    assert.equal(report.dependencies[0].installed, false);
    assert.equal(
      report.dependencies[0].installCommand,
      "npx skills add heliocosta-dev/revenue-centric-design --skill revenue-centric-design -g -y --copy",
    );
    assert.equal(report.missingRequired.length, 1);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("detects a skill installed in any configured root", async () => {
  const firstRoot = await mkdtemp(join(tmpdir(), "landing-dependencies-"));
  const secondRoot = await mkdtemp(join(tmpdir(), "landing-dependencies-"));
  const skillDirectory = join(secondRoot, "mobile-first-design");

  try {
    await mkdir(skillDirectory, { recursive: true });
    await writeFile(join(skillDirectory, "SKILL.md"), "# Mobile first\n");

    const report = await auditDependencies({
      roots: [firstRoot, secondRoot],
      dependencies: [DEPENDENCIES.find(({ name }) => name === "mobile-first-design")],
    });

    assert.equal(report.dependencies[0].installed, true);
    assert.equal(report.dependencies[0].path, join(skillDirectory, "SKILL.md"));
    assert.equal(report.missingRequired.length, 0);
  } finally {
    await rm(firstRoot, { recursive: true, force: true });
    await rm(secondRoot, { recursive: true, force: true });
  }
});

test("does not invent an install source for a private or unregistered skill", async () => {
  const root = await mkdtemp(join(tmpdir(), "landing-dependencies-"));

  try {
    const schwartz = DEPENDENCIES.find(({ name }) => name === "schwartz-copy");
    const report = await auditDependencies({ roots: [root], dependencies: [schwartz] });

    assert.equal(buildInstallCommand(schwartz), null);
    assert.equal(report.dependencies[0].manualSourceRequired, true);
    assert.equal(report.dependencies[0].installCommand, null);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
