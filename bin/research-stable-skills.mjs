#!/usr/bin/env node

import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import process from "node:process";
import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SUITE_PATH = path.join(ROOT, "research-stable.skills.json");
const SOURCE_SKILLS = path.join(ROOT, "skills");
const MANIFEST_NAME = ".research-stable-installed.json";
const AGENTS = ["codex", "claude-code", "opencode"];

const PACKAGE_ROOT = ROOT;

function usage() {
  return `Usage:
  research-stable-skills install [--agent <agent|*>] [--scope project|global] [--yes] [--dry-run]
  research-stable-skills upgrade [--agent <agent|*>] [--scope project|global] [--yes] [--dry-run]
  research-stable-skills uninstall [--agent <agent|*>] [--scope project|global] [--yes] [--dry-run]
  research-stable-skills list

Agents: codex, claude-code, opencode, *
Scope defaults to project.
`;
}

function parseArgs(argv) {
  const args = {
    command: argv[2] || "help",
    agents: [],
    scope: "project",
    yes: false,
    dryRun: false,
  };

  for (let index = 3; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === "--agent" || arg === "-a") {
      args.agents.push(...String(argv[++index] || "").split(",").filter(Boolean));
    } else if (arg === "--scope" || arg === "-s") {
      args.scope = argv[++index] || args.scope;
    } else if (arg === "--global" || arg === "-g") {
      args.scope = "global";
    } else if (arg === "--project" || arg === "-p") {
      args.scope = "project";
    } else if (arg === "--all") {
      args.agents = ["*"];
    } else if (arg === "--yes" || arg === "-y") {
      args.yes = true;
    } else if (arg === "--dry-run") {
      args.dryRun = true;
    } else if (arg === "--help" || arg === "-h") {
      args.command = "help";
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }

  if (args.agents.length === 0) {
    args.agents = ["*"];
  }
  if (!["project", "global"].includes(args.scope)) {
    throw new Error(`Invalid scope: ${args.scope}`);
  }

  return args;
}

async function readJson(filePath) {
  const text = await fs.readFile(filePath, "utf8");
  return JSON.parse(text.replace(/^\uFEFF/, ""));
}

async function pathExists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

function expandAgents(values) {
  if (values.includes("*")) {
    return AGENTS;
  }
  const unique = [...new Set(values)];
  for (const agent of unique) {
    if (!AGENTS.includes(agent)) {
      throw new Error(`Unsupported agent: ${agent}`);
    }
  }
  return unique;
}

function targetRoot(agent, scope) {
  const cwd = process.cwd();
  const home = os.homedir();

  if (scope === "project") {
    if (agent === "codex") return path.join(cwd, ".codex", "skills");
    if (agent === "claude-code") return path.join(cwd, ".claude", "skills");
    if (agent === "opencode") return path.join(cwd, ".opencode", "skills");
  }

  if (agent === "codex") return path.join(home, ".codex", "skills");
  if (agent === "claude-code") return path.join(home, ".claude", "skills");
  if (agent === "opencode") return path.join(home, ".config", "opencode", "skills");

  throw new Error(`Unsupported agent: ${agent}`);
}

async function copyDir(source, destination) {
  await fs.mkdir(path.dirname(destination), { recursive: true });
  await fs.cp(source, destination, { recursive: true, force: true, errorOnExist: false });
}

async function removeDirSafe(target, root) {
  const resolvedTarget = path.resolve(target);
  const resolvedRoot = path.resolve(root);
  if (resolvedTarget === resolvedRoot || !resolvedTarget.startsWith(resolvedRoot + path.sep)) {
    throw new Error(`Refusing to remove path outside target root: ${resolvedTarget}`);
  }
  await fs.rm(resolvedTarget, { recursive: true, force: true });
}

async function confirm(message, expected, yes) {
  if (yes) return;
  const rl = createInterface({ input, output });
  const answer = await rl.question(`${message}\nType '${expected}' to continue: `);
  rl.close();
  if (answer !== expected) {
    throw new Error("Cancelled.");
  }
}

async function readInstalledManifest(root) {
  const manifestPath = path.join(root, MANIFEST_NAME);
  if (!(await pathExists(manifestPath))) {
    return null;
  }
  return readJson(manifestPath);
}

async function writeInstalledManifest(root, suite, agent, scope, dryRun) {
  const manifest = {
    name: suite.name,
    version: suite.version,
    agent,
    scope,
    installedAt: new Date().toISOString(),
    skills: suite.skills,
  };
  const manifestPath = path.join(root, MANIFEST_NAME);
  if (dryRun) {
    console.log(`Would write ${manifestPath}`);
    return;
  }
  await fs.mkdir(root, { recursive: true });
  await fs.writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
}

async function syncAgent(agent, scope, suite, options) {
  const root = targetRoot(agent, scope);
  const installed = await readInstalledManifest(root);
  const previousSkills = new Set(installed?.skills || []);
  const currentSkills = new Set(suite.skills);
  const staleSkills = [...previousSkills].filter((name) => !currentSkills.has(name));

  await fs.mkdir(root, { recursive: true });

  if (staleSkills.length > 0) {
    await confirm(
      `ResearchStable will remove stale ${agent} skills from ${root}: ${staleSkills.join(", ")}`,
      "remove stale research-stable skills",
      options.yes,
    );
  }

  for (const skill of staleSkills) {
    const destination = path.join(root, skill);
    if (options.dryRun) {
      console.log(`Would remove stale ${destination}`);
    } else {
      await removeDirSafe(destination, root);
      console.log(`Removed stale ${destination}`);
    }
  }

  for (const skill of suite.skills) {
    const source = path.join(SOURCE_SKILLS, skill);
    const destination = path.join(root, skill);
    if (!(await pathExists(path.join(source, "SKILL.md")))) {
      throw new Error(`Missing source skill: ${source}`);
    }
    if (options.dryRun) {
      console.log(`Would install ${source} -> ${destination}`);
    } else {
      if (await pathExists(destination)) {
        await removeDirSafe(destination, root);
      }
      await copyDir(source, destination);
      console.log(`Installed ${agent}:${skill} -> ${destination}`);
    }
  }

  await writeInstalledManifest(root, suite, agent, scope, options.dryRun);
}

async function uninstallAgent(agent, scope, suite, options) {
  const root = targetRoot(agent, scope);
  const installed = await readInstalledManifest(root);
  const skills = installed?.skills || suite.skills;

  await confirm(
    `ResearchStable will uninstall ${skills.length} ${agent} skills from ${root}.`,
    "uninstall research-stable skills",
    options.yes,
  );

  for (const skill of skills) {
    const destination = path.join(root, skill);
    if (options.dryRun) {
      console.log(`Would remove ${destination}`);
    } else {
      await removeDirSafe(destination, root);
      console.log(`Removed ${destination}`);
    }
  }

  const manifestPath = path.join(root, MANIFEST_NAME);
  if (options.dryRun) {
    console.log(`Would remove ${manifestPath}`);
  } else {
    await fs.rm(manifestPath, { force: true });
    console.log(`Removed ${manifestPath}`);
  }
}

async function main() {
  const args = parseArgs(process.argv);
  if (args.command === "help") {
    console.log(usage());
    return;
  }

  const suite = await readJson(path.join(PACKAGE_ROOT, "research-stable.skills.json"));

  if (args.command === "list") {
    console.log(`${suite.name}@${suite.version}`);
    for (const skill of suite.skills) {
      console.log(`- ${skill}`);
    }
    return;
  }

  const agents = expandAgents(args.agents);
  const options = { yes: args.yes, dryRun: args.dryRun };

  if (args.command === "install" || args.command === "upgrade" || args.command === "update") {
    for (const agent of agents) {
      await syncAgent(agent, args.scope, suite, options);
    }
    return;
  }

  if (args.command === "uninstall" || args.command === "remove") {
    for (const agent of agents) {
      await uninstallAgent(agent, args.scope, suite, options);
    }
    return;
  }

  throw new Error(`Unknown command: ${args.command}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
