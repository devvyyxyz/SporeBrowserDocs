---
order: 2
icon: mods/editor
text: InfiniteScale
route: /mods/editor/infinite-scale/
tags:
  - editor
  - scale
nav: false
---
# Infinite Scale

Greatly expands the creature editor's part scaling range. Parts can shrink to zero and grow to the largest finite single-precision floating-point value the game supports (effectively unbounded for normal editing, but not literal infinity).

## Requirements

- Spore with Galactic Adventures
- ModAPI-compatible mod loader
- Universal Property Enhancer (UPE) — without UPE the global part-scale overrides are not applied.

## Notes

- Very large creations may exceed Spore's normal save limits; use force save if needed.

## Download

Available on the [Releases page](https://github.com/devvyyxyz/.../releases). File: `InfScale.package`.

## Test

1. Launch Spore, choose **Create > Creature**.
2. Add a part and scale it far beyond normal limits in both directions.
3. Save and reopen the creature to confirm extreme scales persist.
