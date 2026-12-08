#!/usr/bin/env node

import { access } from "node:fs/promises";
import { homedir } from "node:os";
import { delimiter, join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";

export const DEPENDENCIES = [
  {
    name: "revenue-centric-design",
    required: true,
    source: "heliocosta-dev/revenue-centric-design",
    purpose: "arquitetura comercial, prova, oferta e CTAs",
  },
  {
    name: "schwartz-copy",
    required: true,
    source: null,
    purpose: "copy persuasiva baseada em Breakthrough Advertising",
  },
  {
    name: "mobile-first-design",
    required: true,
    source: "secondsky/claude-skills",
    purpose: "decisões mobile first e responsividade",
  },
  {
    name: "vercel-react-best-practices",
    required: true,
    source: "vercel-labs/agent-skills",
    purpose: "arquitetura e performance em React e Next.js",
  },
  {
    name: "web-performance-optimization",
    required: true,
    source: "secondsky/claude-skills",
    purpose: "Core Web Vitals e orçamento de carregamento",
  },
  {
    name: "find-animation-opportunities",
    required: true,
    source: "emilkowalski/skills",
    purpose: "seleção criteriosa das oportunidades de movimento",
  },
  {
    name: "animate",
    required: true,
    source: "emilkowalski/skills",
    purpose: "implementação de movimento conciso e profissional",
  },
  {
    name: "no-ai-slop",
    required: false,
    source: "petergyang/no-ai-slop",
    purpose: "refino opcional de naturalidade da copy",
  },
];

function uniquePaths(paths) {
  const seen = new Set();

  return paths.filter((path) => {
    if (!path) return false;
    const absolutePath = resolve(path);
    const key = process.platform === "win32" ? absolutePath.toLowerCase() : absolutePath;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function defaultSkillRoots({ cwd = process.cwd(), home = homedir() } = {}) {
  const extraRoots = process.env.LANDING_SKILL_ROOTS
    ? process.env.LANDING_SKILL_ROOTS.split(delimiter)
    : [];
  const codexHome = process.env.CODEX_HOME;

  return uniquePaths([
    ...extraRoots,
    join(cwd, ".agents", "skills"),
    join(cwd, ".codex", "skills"),
    join(cwd, "skills"),
    codexHome ? join(codexHome, "skills") : null,
    join(home, ".agents", "skills"),
    join(home, ".codex", "skills"),
    join(home, ".claude", "skills"),
  ]);
}

export function buildInstallCommand(dependency) {
  if (!dependency?.source) return null;
  return `npx skills add ${dependency.source} --skill ${dependency.name} -g -y --copy`;
}

async function findInstalledSkill(name, roots) {
  for (const root of roots) {
    const skillPath = join(resolve(root), name, "SKILL.md");

    try {
      await access(skillPath);
      return skillPath;
    } catch {
      // Continue through every configured root before reporting the skill as missing.
    }
  }

  return null;
}

export async function auditDependencies({
  roots = defaultSkillRoots(),
  dependencies = DEPENDENCIES,
} = {}) {
  const normalizedRoots = uniquePaths(roots);
  const results = [];

  for (const dependency of dependencies) {
    if (!dependency) continue;
    const path = await findInstalledSkill(dependency.name, normalizedRoots);
    const installCommand = buildInstallCommand(dependency);

    results.push({
      ...dependency,
      installed: Boolean(path),
      path,
      installCommand,
      manualSourceRequired: !path && !dependency.source,
    });
  }

  return {
    roots: normalizedRoots,
    dependencies: results,
    missingRequired: results.filter(({ installed, required }) => required && !installed),
    missingOptional: results.filter(({ installed, required }) => !required && !installed),
  };
}

function installDependency(dependency) {
  const executable = process.platform === "win32" ? "npx.cmd" : "npx";
  const args = [
    "--yes",
    "skills",
    "add",
    dependency.source,
    "--skill",
    dependency.name,
    "-g",
    "-y",
    "--copy",
  ];

  return spawnSync(executable, args, { stdio: "inherit" });
}

function printReport(report) {
  console.table(
    report.dependencies.map((dependency) => ({
      Skill: dependency.name,
      Status: dependency.installed
        ? "instalada"
        : dependency.required
          ? "obrigatória ausente"
          : "opcional ausente",
      Origem: dependency.source ?? "fonte pública não registrada",
    })),
  );

  for (const dependency of [...report.missingRequired, ...report.missingOptional]) {
    if (dependency.installCommand) {
      console.log(`${dependency.name}: ${dependency.installCommand}`);
    } else {
      console.log(
        `${dependency.name}: informe uma cópia local confiável ou a origem canônica; não há repositório público registrado.`,
      );
    }
  }
}

async function runCli() {
  const args = new Set(process.argv.slice(2));
  const shouldInstall = args.has("--install");
  const includeOptional = args.has("--include-optional");
  const json = args.has("--json");

  let report = await auditDependencies();

  if (shouldInstall) {
    const candidates = report.dependencies.filter(
      ({ installed, required, source }) =>
        !installed && source && (required || includeOptional),
    );

    for (const dependency of candidates) {
      console.log(`Instalando ${dependency.name} de ${dependency.source}...`);
      const result = installDependency(dependency);
      if (result.error || result.status !== 0) {
        console.error(`Não foi possível instalar ${dependency.name}.`);
      }
    }

    report = await auditDependencies();
  }

  if (json) {
    process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
  } else {
    printReport(report);
  }

  if (report.missingRequired.length > 0) process.exitCode = 1;
}

const invokedPath = process.argv[1] ? pathToFileURL(resolve(process.argv[1])).href : "";

if (invokedPath === import.meta.url) {
  runCli().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
