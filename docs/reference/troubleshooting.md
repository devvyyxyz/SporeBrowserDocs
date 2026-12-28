---
order: 1
route: /reference/troubleshooting/
tags:
  - troubleshoot
nav: false
icon: reference/troubleshooting
---
# Troubleshooting

## Missing pack tabs / thumbnails

- Confirm UPE is installed and its **Palette Icons** feature is enabled.
- Restart Spore after changing UPE settings.
- Ensure the mod's `.package` is in the `Data` folder and loaded by the ModAPI launcher.

## Parts not appearing or not persisting

- Send game logs and a screenshot of the relevant palette.
- Verify Spore: Galactic Adventures is installed (base Spore alone is unsupported).
- Check for conflicting mods overriding the same palette files.

## Mods not loading at all

- Launch through the ModAPI launcher, not the game executable directly.
- On Linux/Proton, verify `WINEPREFIX` and working directory match the Spore prefix.
- Confirm `.package` files are in the correct `Data` folder for the active prefix.

## Extreme scales not saving

- Use force save for very large creations.
- Confirm UPE is installed (Infinite Scale depends on it).

## Performance / memory with HD Textures

- HD Textures raises base textures to 1024x; lower settings or remove the mod if VRAM is limited.
