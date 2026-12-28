---
order: 2
route: /getting-started/requirements/
tags:
  - requirements
nav: false
icon: guides/requirements
---
# Requirements

## Game

- **Spore with Galactic Adventures** (expansion). Base Spore alone is not enough for any mod in this collection.
- Windows build of the game, or the Windows build running under Proton on Linux.

## Mod loader

- A **ModAPI-compatible mod loader** is required to mount `.package` files and load DLLs.
- Data-only mods still need the loader; do not copy files into the game install manually.

## Universal Property Enhancer (UPE)

Required by mods that use palette icons or property overrides:

- **Parts: Grox** — UPE Palette Icons feature (for the Grox pack tab).
- **Parts: Cells** — UPE Palette Icons feature.
- **Parts: Tribal** — UPE Palette Icons feature.
- **Infinite Scale** — UPE (global part-scale overrides).
- **Cell Stage+** — see its own notes (may require CellStagePartsAPI).

UPE settings to enable:

1. Open UPE's configuration.
2. Enable **Palette Icons**.
3. Save and restart Spore.

## Per-mod requirements

| Mod | Requires |
| --- | --- |
| SporeSettings | ModAPI loader |
| Infinite Scale | ModAPI loader, UPE |
| Parts: Grox | Spore GA, ModAPI loader, UPE Palette Icons |
| Parts: Cells | Spore GA, ModAPI loader, UPE Palette Icons |
| Parts: Tribal | Spore GA, ModAPI loader, UPE Palette Icons |
| Cell Stage+ | Spore GA, ModAPI loader, CellStagePartsAPI (see mod page) |
| Creature Stage+ | Spore GA, ModAPI loader |
| Tribal Stage+ | Spore GA, ModAPI loader |
| HD Textures | Spore GA, ModAPI loader |

## Hardware

- Spore's own minimum specs, plus disk space for HD texture variants.
- HD Textures raises base textures to 1024x; allow extra VRAM/RAM.

## Not supported

- Console or Mac builds of Spore.
- Heavily modified installs that override the same palette files; resolve conflicts before installing.
