#!/usr/bin/env python3
"""Create a ResearchStable probe directory and starter probe.md."""

from __future__ import annotations

import argparse
from datetime import date
from pathlib import Path
import re
import sys


def slugify(value: str) -> str:
    value = value.strip().lower()
    value = re.sub(r"[^a-z0-9]+", "-", value)
    value = value.strip("-")
    return value or "probe"


def build_probe_text(name: str, direction: str | None) -> str:
    direction_text = direction or "TBD"
    return f"""# Probe: {name}

## Research Link

Direction: {direction_text}
Claim or uncertainty: TBD

## Why This Probe Matters

TBD

## Minimal Method

TBD

## Safety and Resource Bounds

Runtime: TBD
Hardware: TBD
Data: TBD
External services: TBD
Destructive risk: TBD

## Commands

```text
TBD
```

## Raw Result

TBD

## Interpretation

TBD

## Limits

TBD

## State Updates

- Evidence: TBD
- Direction: TBD
- Fronts: TBD
- Dead ends: TBD

## Next Move

TBD
"""


def main() -> int:
    parser = argparse.ArgumentParser(description="Create a .rs probe scaffold.")
    parser.add_argument("name", help="Probe display name")
    parser.add_argument("--root", default=".", help="Repository root")
    parser.add_argument("--direction", help="Related direction name or path")
    parser.add_argument("--date", default=date.today().isoformat(), help="YYYY-MM-DD")
    parser.add_argument("--dry-run", action="store_true", help="Print target path only")
    args = parser.parse_args()

    root = Path(args.root).resolve()
    probe_dir = root / ".rs" / "probes" / f"{args.date}-{slugify(args.name)}"

    if args.dry_run:
        print(probe_dir)
        return 0

    if probe_dir.exists():
        print(f"Probe already exists: {probe_dir}", file=sys.stderr)
        return 1

    (probe_dir / "scripts").mkdir(parents=True)
    (probe_dir / "results").mkdir()
    (probe_dir / "probe.md").write_text(
        build_probe_text(args.name, args.direction),
        encoding="utf-8",
        newline="\n",
    )
    print(probe_dir)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
