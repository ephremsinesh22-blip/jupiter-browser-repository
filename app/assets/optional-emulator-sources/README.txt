JUPITER BUNDLED EMULATORS: LICENSES AND CORRESPONDING SOURCE

Jupiter Browser bundles unmodified Windows builds of these projects:

Azahar 2126.2 (Windows MXE build)
- License: GNU General Public License, version 2 or later (GPL-2.0-or-later).
- Official project: https://github.com/azahar-emu/azahar
- Official release: https://github.com/azahar-emu/azahar/releases/tag/2126.2
- Corresponding source archive: azahar-unified-source-2126.2.tar.xz (in this folder).

Dolphin 2609a (Windows x64)
- License: GNU General Public License, version 2 or later (GPL-2.0-or-later); components may have their own licenses.
- Official project: https://github.com/dolphin-emu/dolphin
- Official release/downloads: https://dolphin-emu.org/download/
- Corresponding source archive: dolphin-source-2609a.tar.gz (in this folder).
- The build's COPYING and component license notices are included beside Dolphin.exe.

Citron Neo nightly 56dad8119 (Windows x64, clang-cl)
- License: GNU General Public License, version 3 or later (GPL-3.0-or-later).
- Project: https://github.com/citron-neo/emulator
- Official CI releases: https://github.com/citron-neo/CI/releases
- Binary archive supplied by the Jupiter user; SHA-256: BBC4BBE324228362ED1D119732D9A37A6041FB7200D67BF7A9757C50480013DB.
- Matching source revision: 56dad8119520160b744b959ba07f1e19538e97c1.
- Corresponding source snapshot: citron-neo-source-56dad8119.zip (in this folder). The source tree includes its license texts, build scripts, and pinned dependency references.
- Citron Neo stores its portable data in its user folder. Jupiter launches citron.exe as a separate process and passes the selected game file.
- Jupiter omits the optional portable user folder so Citron keeps its settings, keys, firmware, and saves in its normal per-user profile across Jupiter updates.

PCSX2 2.8.2 (Windows x64 Qt)
- License: GNU General Public License, version 3 or later (GPL-3.0-or-later). The bundled build includes docs/GPL.html and docs/ThirdPartyLicenses.html.
- Official project: https://github.com/PCSX2/pcsx2
- Official release: https://github.com/PCSX2/pcsx2/releases/tag/v2.8.2
- Source tag/revision: v2.8.2 / fd9d310. Matching source archive: pcsx2-v2.8.2-source.tar.gz (in this folder).
- Source archive SHA-256: 8D1762D568C92198E61A284064D0E5C0D2C6AB1C5BAC60EF1330DD0FE44D10A7.
- Windows binary archive supplied by the Jupiter user; SHA-256: 7DFC829CA1994CC1045AC49F05E39B6CF968B72E6A374C40E05C2A2B4AC200B4.
- PCSX2 is bundled in Jupiter's Windows executable and runs as a separate process. Configure a PS2 BIOS dumped from your own console in PCSX2. Jupiter does not include BIOS files or games.

RPCS3 0.0.44-20691 (Windows x64 MSVC)
- License: GNU General Public License, version 2 only (GPL-2.0-only). The bundled build includes LICENSE.
- Official Windows binary release: https://github.com/RPCS3/rpcs3-binaries-win/releases/tag/build-ee50b804ac62483b452daa1e6df80ffed1e72c99
- Binary archive SHA-256: 2D2ACBE0F96E65A8DA835F3A5803A1A1EE6F234FEA80B64C59DE1BF983E13153.
- Matching source commit: ee50b804ac62483b452daa1e6df80ffed1e72c99. Corresponding source archive: rpcs3-v0.0.44-20691-ee50b804-source.tar.gz.
- Source archive SHA-256: 9E611B6AC9ECC9755B1267A135E736F50B83A48B4B911EB001E27852AD9FF997.
- RPCS3 is bundled in Jupiter and launches as a separate process. Install PS3 system software obtained from Sony inside RPCS3. Jupiter does not include firmware or games.

xemu 0.8.140 (Windows x86_64)
- License: GNU General Public License, version 2 (GPL-2.0). The Windows build includes LICENSE.txt.
- Official project and release: https://github.com/xemu-project/xemu/releases/tag/v0.8.140
- Windows binary release ZIP SHA-256: 16032D96F752EF9C7B7872B5341800914497F0695EC47640FE0C1A404FB2C896.
- Corresponding source snapshot: xemu-v0.8.140-source.tar.gz (in this folder).
- Source snapshot SHA-256: 19C206F49CD3F039CD664B8136BC5395CDF4B344C220BA8E321CEA1F502ABAF6.
- Jupiter bundles xemu.exe and its license. Xbox system firmware, HDD images, and games are not included.

The source archives are provided for the bundled GPL programs. They can be unpacked with a compatible archive tool and are not required by Jupiter at runtime.

Jupiter does not include PlayStation 3 system software, game ROMs/images, BIOS files, or Nintendo keys. Provide files dumped from systems and games you are allowed to use. In Citron, use Tools → Install Decryption Keys and Tools → Install Firmware for files dumped from your own console.
