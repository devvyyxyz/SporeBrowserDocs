---
category: Mods
subcategory: Visual
order: 1
route: /mods/visual/spore-refined-graphics/
tags:
  - visual
nav: false
---
**The Spore you remember, just cleaner.**  A lighting and rendering mod for Spore: Galactic Adventures.

> **Status:** Beta, not released yet. It mostly works, but expect crashes, shadow glitches and frame rate drops. Back up your saves first.

Banner

Features · Install · Screenshots · Settings · Known issues · Troubleshooting · For modders · Licence

---

## Features

The aim is to keep Spore's original style while making it look clearer and more grounded. Changes work in Cell, Creature, Tribal, Civilisation, Space, the editors and Adventures.

### Lighting

- Better sun direction and colour
- Darker ambient light for more contrast
- Day and night lighting changes
- Different lighting for each planet type

### Dynamic shadows

- Cast and received by creatures, plants, rocks, buildings, vehicles and terrain

### Water and atmosphere

- New water colour and clarity
- Waves and reflections
- Improved sky and clouds
- New fog and haze

### Creatures and materials

- Sharper, higher resolution textures
- Better bump and surface detail
- Shinier skin and coat paints
- Improved lighting on creature skin

## Screenshots

### Lighting

|Original|Modded|
|---|---|
|Original lighting|Modded lighting|

### Shadows

|Original|Modded|
|---|---|
|Original shadows|Modded shadows|

### Water and sky

|Original|Modded|
|---|---|
|Original water|Modded water|

### Creatures

|Original|Modded|
|---|---|
|Original creature|Modded creature|

### Stages and editors

|Cell|Creature|Tribal|
|---|---|---|
|Cell|Creature|Tribal|

|Civilisation|Space|Editor|
|---|---|---|
|Civilisation|Space|Editor|

### Video

_[Add a trailer or comparison video link.]_

## Supported versions

|Platform|Tested|
|---|---|
|Steam Galactic Adventures|Yes|
|GOG Galactic Adventures|Yes|
|EA app Galactic Adventures|Yes|
|Linux / Steam Deck (Proton)|Yes|

## Install

You need Spore: Galactic Adventures and the Spore ModAPI Launcher Kit.

1. Install the [Spore ModAPI Launcher Kit](https://github.com/Spore-Community/modapi-launcher-kit/releases).
2. Download the latest `.sporemod` file from this repo's **Releases** page.
3. Close Spore.
4. Open the **Spore ModAPI Easy Installer** and select the `.sporemod` file.
5. Start the game using the **Spore ModAPI Launcher**.

### Linux and Steam Deck

_[Add your tested Proton version and setup steps here.]_

### Uninstall

Close Spore, open the **Spore ModAPI Easy Uninstaller**, select Spore Refined Graphics and remove it.

## Settings

Change presets and toggles from the in-game menu or the config file in the mod folder.

- **In-game menu:** _[How to open it]_
- **Config file:** _[File name and location]_

### Presets

Low, Medium and High all keep every effect. Lower presets reduce their quality.

|Preset|Best for|Shadows|Water and sky|Materials|
|---|---|---|---|---|
|Low|Weaker PCs|_[Value]_|_[Value]_|_[Value]_|
|Medium|Most players|_[Value]_|_[Value]_|_[Value]_|
|High|Stronger PCs|_[Value]_|_[Value]_|_[Value]_|

### Toggles

|Toggle|Default|Config key|
|---|---|---|
|Dynamic shadows|_[On/Off]_|_[Key]_|
|New lighting|_[On/Off]_|_[Key]_|
|Water and atmosphere|_[On/Off]_|_[Key]_|
|Creature materials|_[On/Off]_|_[Key]_|

## Performance

||Minimum|Recommended|
|---|---|---|
|CPU|_[Add]_|_[Add]_|
|GPU|_[Add]_|_[Add]_|
|RAM|_[Add]_|_[Add]_|
|Target FPS|_[Add]_|_[Add]_|

## Compatibility

|Mod or tool|Works together?|
|---|---|
|ReShade|Yes, tested|
|Sneky Graphics|Yes, tested|
|HD texture mods|Yes, tested|
|4GB patch|Yes, tested|

## Known issues

- **Low frame rate** in some setups
- **Shadow flickering or glitches**
- **Crashes** can happen when starting the game, loading a planet, switching stages or editors, or at random during longer sessions

## Troubleshooting

**The game looks the same.** Make sure you started Spore through the ModAPI Launcher.

**Low frame rate.** Switch to the Low preset, then try turning off dynamic shadows.

**Shadows flicker.** Turn off dynamic shadows and report where it happened.

**Crashes.** Remove other graphics mods and try again. If it still happens, open an issue.

## FAQ

**Does it change Spore's art style?** No. The goal is the original look, just cleaner.

**Can I turn single effects off?** Yes, use the toggles in Settings.

**Is it safe for existing saves?** It has been tested with both new and existing saves, but crashes can still happen. Back up your saves first.

## Changelog

### [Version] - [Date]

- _[First beta notes]_

## Reporting bugs

Open an issue on this repo and include:

- Your Spore version and platform
- Your CPU, GPU and RAM
- Your preset and toggles
- When it crashed: startup, planet loading, stage or editor switch, or mid-session
- Other installed mods
- Steps to make it happen, plus a screenshot

## For modders

The `.sporemod` package contains two parts:

|File|Job|
|---|---|
|`.package`|Game data and assets, such as materials, textures and shaders|
|`.dll`|New rendering code, loaded through the Spore ModAPI|

Built with the [Spore ModAPI SDK](https://github.com/emd4600/Spore-ModAPI).

### How it works

The `.dll` creates its own shadow textures, loads its own shader files and has shadow settings such as resolution. _[Confirm the technique, for example shadow mapping, and describe the render steps.]_

The `.package` adds or overrides:

- Custom HLSL shaders
- Materials and textures
- Lighting and atmosphere settings
- Models and effect assets

Mods that change the same files may clash.

### Build tools

- Visual Studio with the Spore ModAPI SDK
- SporeModder FX
- ReShade tools
- An image editor for textures

### Source layout and build steps

_[Add folder layout and steps.]_

## Roadmap

- [ ] First public beta
- [ ] Fix known crashes
- [ ] Fix shadow flickering
- [ ] 1.0 release
- [ ] Before and after screenshots
- [ ] Publish preset details

## Licence

**Source visible, all rights reserved.** Copyright © [Year] [Your name].

This applies only to the original work in this project. Some files are edited versions of Spore's game files, and the rights to the original material stay with Electronic Arts.

You can read the source here. You may not copy, change, redistribute or reuse it without written permission, apart from what GitHub's Terms of Service allow, such as viewing and forking on GitHub. You may download official releases and use them for your own gameplay.

To contribute, open an issue first.

## Credits

- The Spore modding community and the ModAPI developers
- Electronic Arts and Maxis, for Spore and the original game files some assets are based on

_This is a fan project. It isn't affiliated with or endorsed by Electronic Arts or Maxis._