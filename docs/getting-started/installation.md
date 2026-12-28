---
order: 0
route: /getting-started/installation
tags:
  - install
  - setup
nav: true
icon: guides/installation
---
# Installation

This guide covers installing the devvyyxyz Spore mod collection on Windows and on Linux through Proton.

## Prerequisites

1. **Spore with Galactic Adventures** installed.
   - Windows: any official install (Steam, Origin/EA App, GOG, disc).
   - Linux: install the Windows build through Steam with Proton, or run it under Proton manually.
2. A **ModAPI-compatible mod loader** for any mod that ships a DLL.
   - Data-only mods (parts, palettes) still need the loader to mount `.package` files.
3. **Universal Property Enhancer (UPE)** for mods that rely on palette icons or property overrides.
   - Enable the **Palette Icons** feature in UPE's settings for the Parts-* mods.

## Step-by-step (Windows)

1. Download the latest release from the [Releases page](https://github.com/devvyyxyz/.../releases).
2. Extract the archive anywhere (e.g. `C:\SporeMods\devvyyxyz`).
3. Copy every `.package` file into your Spore `Data` folder:
   - Steam: `C:\Program Files (x86)\Steam\steamapps\common\Spore\Data`
   - Or use the ModAPI installer if one is provided.
4. If a mod ships a DLL, place it in the ModAPI `Mods` folder and enable it in the ModAPI launcher.
5. Launch Spore through the ModAPI launcher (not directly).
6. Verify in-game:
   - Open **Create > Creature**, then **Details**; confirm the new pack tabs appear.
   - Open the pause menu; confirm **SporeSettings** entries appear.

## Step-by-step (Linux / Proton)

1. Install Spore + Galactic Adventures through Steam with Proton.
2. Find the Proton prefix `Data` folder:
   `~/.steam/steam/steamapps/compatdata/<appid>/pfx/drive_c/.../Spore/Data`
3. Copy `.package` files into that `Data` folder.
4. Place DLLs in the ModAPI `Mods` folder inside the same prefix.
5. Launch with the ModAPI launcher through Proton (add it as a non-Steam game or use the Proton run command).
6. If mods do not load, check that the working directory and `WINEPREFIX` match the Spore prefix.

## Updating

- Replace old `.package` files with the new ones; keep filenames identical so references survive.
- Remove obsolete packages listed in the release notes before updating.
- Back up your `Data` folder and save games before major updates.

## Uninstalling

- Delete the mod's `.package` (and DLL) files from `Data` / `Mods`.
- The collection is additive; removing files restores vanilla behavior.
- SporeSettings entries disappear automatically once the mod is removed.

## Troubleshooting

See [Troubleshooting](/reference/troubleshooting). For missing tabs/thumbnails, first confirm UPE's Palette Icons feature is enabled.
