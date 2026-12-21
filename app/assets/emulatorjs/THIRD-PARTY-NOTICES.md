# Third-party emulator notices

Jupiter's Nintendo DS player uses the Pilas-melonDS HTML5/WebAssembly frontend and melonDS core, from https://github.com/josepilas/pilas-melonds (MPL-2.0). Jupiter includes the upstream app, styles, audio worklet, WebAssembly module, and upstream license under `melonds/`; the Jupiter embed mode and message bridge are local changes. This lets DS gameplay render through its software canvas and play sound through WebAudio without the DeSmuME WebGL path. The complete upstream README and source files are retained with the bundled app.

Jupiter also bundles a locally built SkyEmu v5 web core for Game Boy, Game Boy Color, and Game Boy Advance, with Jupiter's 12-slot save-state limit and in-player Action Replay shortcut. It runs locally in Jupiter using WebAssembly; ROM data is read from the selected local file and is not sent to SkyEmu. The SkyEmu MIT license is included in `skyemu/LICENSE`.

Jupiter bundles the EmulatorJS frontend and RAR/7z decompressors (GPL-3.0) and `pcsx_rearmed` PS1 core (core build 2.0.2, GPL-2.0) under `psx/`. The WebAssembly core packages include both WebGL 2 and compatibility variants, and load through Jupiter's local player server. Jupiter's local loader disables the upstream online version check and keeps the missing-file fallback on localhost. The game image and BIOS are served locally; PS1 emulation does not need an internet connection. GPL license texts are retained under `psx/licenses/` and in the core packages. EmulatorJS and core source repositories: https://github.com/EmulatorJS/EmulatorJS, https://github.com/EmulatorJS/build, and https://github.com/EmulatorJS/pcsx_rearmed.

Corresponding source repositories:

- Pilas-melonDS: https://github.com/josepilas/pilas-melonds
- SkyEmu web build (v5): https://github.com/skylersaleh/SkyEmu/tree/gh-pages/v5
- SkyEmu source: https://github.com/skylersaleh/SkyEmu
- EmulatorJS: https://github.com/EmulatorJS/EmulatorJS

Jupiter does not include game ROMs or console firmware. The `psx-bios/scph1001.bin` file in this personal build was supplied by the Jupiter user; it is separate from EmulatorJS and was not sourced from its project or CDN. Jupiter's local changes to EmulatorJS are the loader's offline version-check override, localhost-only missing-file fallback, local asset paths, and status bridge.
