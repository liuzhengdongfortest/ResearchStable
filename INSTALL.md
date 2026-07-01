# Installing ResearchStable

ResearchStable keeps one editable skill source tree in `skills/` and generates adapter layouts for Codex, Claude Code, and OpenCode.

The plugin contains all current skills:

- `rs`
- `rs-init`
- `rs-explore`
- `rs-probe`
- `rs-synth`
- `rs-close`

## Universal Skill Installer

For users who only want the skills and do not need platform-specific plugin metadata, use the ResearchStable suite installer. Unlike generic `skills add`, it tracks the suite manifest and removes stale skills when the suite changes.

Install all ResearchStable skills from GitHub:

```powershell
npx github:liuzhengdongfortest/ResearchStable install --agent '*' --scope project --yes
```

Install globally:

```powershell
npx github:liuzhengdongfortest/ResearchStable install --agent '*' --scope global --yes
```

Install for specific agents only:

```powershell
npx github:liuzhengdongfortest/ResearchStable install --agent claude-code,opencode --scope global --yes
```

List available skills before installing:

```powershell
npx github:liuzhengdongfortest/ResearchStable list
```

Upgrade installed ResearchStable skills. This also removes skills that used to be part of the suite but are no longer listed in `research-stable.skills.json`:

```powershell
npx github:liuzhengdongfortest/ResearchStable upgrade --agent '*' --scope global --yes
```

Remove ResearchStable skills:

```powershell
npx github:liuzhengdongfortest/ResearchStable uninstall --agent '*' --scope global --yes
```

Notes:

- Agents are `codex`, `claude-code`, and `opencode`.
- Scope is `project` or `global`.
- Omit `--yes` to require confirmation before stale removal or uninstall.
- Start a new agent session after install or update.

The generic npm `skills` CLI still works for ad hoc use:

```powershell
npx skills add liuzhengdongfortest/ResearchStable --all --copy
```

But it does not provide ResearchStable suite garbage collection, so prefer `npx github:liuzhengdongfortest/ResearchStable ...` for installation, upgrade, and uninstall.

## Install From GitHub

Codex can install from the GitHub marketplace:

```powershell
codex plugin marketplace add liuzhengdongfortest/ResearchStable --ref main --sparse marketplace.json --sparse plugins/research-stable
codex plugin add research-stable@researchstable-local
```

Claude Code can install from the GitHub marketplace:

```powershell
claude plugin marketplace add liuzhengdongfortest/ResearchStable --sparse .claude-plugin plugins
claude plugin install research-stable@researchstable-local
```

OpenCode uses native skill directories, so install by cloning the repository first:

```powershell
git clone https://github.com/liuzhengdongfortest/ResearchStable.git
cd ResearchStable
powershell -ExecutionPolicy Bypass -File .\scripts\manage-opencode-skills.ps1 -Action Install -Scope Global
```

After installing, start a new agent session so the skills are loaded.

## Codex: Install From This Repository

From this repository root, add the local marketplace once:

```powershell
codex plugin marketplace add .
```

Then install the plugin:

```powershell
codex plugin add research-stable@researchstable-local
```

Start a new Codex thread after installing so the skills are picked up.

## Upgrade During Local Development

After changing files under `skills/`, sync the generated targets:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\sync-plugin-skills.ps1
```

Then update the Codex plugin cachebuster:

```powershell
python <path-to-plugin-creator>\scripts\update_plugin_cachebuster.py .\plugins\research-stable
```

Then reinstall:

```powershell
codex plugin add research-stable@researchstable-local
```

Start a new Codex thread after reinstalling.

## Codex: Delete

Remove the plugin installation:

```powershell
codex plugin remove research-stable
```

If you also want to remove this local marketplace from Codex, use the Codex plugin marketplace management command for your installed marketplace entry.

## Claude Code: Install From This Repository

Add the repository marketplace:

```powershell
claude plugin marketplace add .
```

Install the plugin:

```powershell
claude plugin install research-stable@researchstable-local
```

Restart Claude Code or reload plugins after installing.

## Claude Code: Upgrade

Sync generated targets:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\sync-plugin-skills.ps1
```

Then update:

```powershell
claude plugin update research-stable
```

Restart Claude Code or reload plugins after updating.

## Claude Code: Delete

```powershell
claude plugin uninstall research-stable
```

To remove the marketplace:

```powershell
claude plugin marketplace remove researchstable-local
```

## OpenCode: Project-Local Skills

OpenCode can use the generated project-local skills under:

```text
.opencode/skills/
```

After changing files under `skills/`, sync:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\sync-plugin-skills.ps1
```

Then start OpenCode in this repository:

```powershell
opencode .
```

OpenCode's `plugin` command installs npm modules, so ResearchStable uses the native skill directory rather than an npm plugin in this version.

## OpenCode: One-Command Skill Management

OpenCode discovers skills from project `.opencode/skills/<name>/SKILL.md` and global `~/.config/opencode/skills/<name>/SKILL.md` paths. ResearchStable provides a management script for installing all `rs*` skills together.

Project-local install:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\manage-opencode-skills.ps1 -Action Install -Scope Project
```

Global install:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\manage-opencode-skills.ps1 -Action Install -Scope Global
```

Project-local upgrade:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\manage-opencode-skills.ps1 -Action Upgrade -Scope Project
```

Global upgrade:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\manage-opencode-skills.ps1 -Action Upgrade -Scope Global
```

Project-local uninstall:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\manage-opencode-skills.ps1 -Action Uninstall -Scope Project
```

Global uninstall:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\manage-opencode-skills.ps1 -Action Uninstall -Scope Global
```

For non-interactive automation, add `-Force`. To preview changes, add `-WhatIf`.

## Source Layout

Editable source skills live in:

```text
skills/
```

The installable plugin copy lives in:

```text
plugins/research-stable/skills/
```

The OpenCode project-local copy lives in:

```text
.opencode/skills/
```

When editing source skills, sync generated targets before upgrading or launching another agent.
