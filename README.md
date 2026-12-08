# EzySlides downloads

[English](README.md) · [简体中文](README.zh-Hans.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Русский](README.ru.md)


EzySlides supports .ezyslides playlist files. Extract Portable into a writable folder.

EzySlides is an offline slideshow controller for Mac and Windows, with separate operator and audience windows. Downloads are free; no account or payment is required. This repository contains downloads and public documentation only. Application source is private.

## Downloads · 0.3.1

| Platform | Package | Download |
| --- | --- | --- |
| Mac Apple Silicon · macOS 13+ | DMG — recommended | [EzySlides-0.3.1-macOS-ARM64.dmg](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-macOS-ARM64.dmg) |
| Mac Apple Silicon · macOS 13+ | ZIP — alternative | [EzySlides-0.3.1-macOS-ARM64.zip](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-macOS-ARM64.zip) |
| Windows x64 · Intel/AMD | Standard — recommended | [EzySlides-0.3.1-Windows-x64.zip](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-Windows-x64.zip) |
| Windows ARM64 · Windows on Arm | Standard — recommended | [EzySlides-0.3.1-Windows-ARM64.zip](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-Windows-ARM64.zip) |
| Windows x64 · Intel/AMD | Portable | [EzySlides-0.3.1-Windows-x64-PortableData.zip](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-Windows-x64-PortableData.zip) |
| Windows ARM64 · Windows on Arm | Portable | [EzySlides-0.3.1-Windows-ARM64-PortableData.zip](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/EzySlides-0.3.1-Windows-ARM64-PortableData.zip) |
| Mac | SHA-256 checksums | [SHA256SUMS-macOS.txt](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/SHA256SUMS-macOS.txt) |
| Windows | SHA-256 checksums | [SHA256SUMS-Windows.txt](https://github.com/shrill3713/EzySlides-downloads/releases/download/v0.3.1/SHA256SUMS-Windows.txt) |

## Requirements

Mac: Apple Silicon and macOS 13 or later; these packages do not support Intel Macs. Windows: Windows 11 25H2 (build 26200) or later, x64 or ARM64. Windows packages include their .NET and Windows App SDK runtimes.

## Install on Mac

1. Download the DMG, open it, and drag **EzySlides** on the left to **Applications** on the right. Only these two items are visible. Eject the disk image and open EzySlides from Applications.
2. For the alternative ZIP, extract it and move EzySlides.app to Applications.
3. The app and DMG are Developer ID signed, but **not notarized by Apple**. If macOS blocks the app or DMG, try opening that item once and dismiss the warning. Open **System Settings → Privacy & Security → Security → Open Anyway**, then authenticate and confirm Open. Repeat for the installed app if separately blocked. Managed Macs may restrict this option. Use it only for this trusted download; do not bypass malware or damaged-app warnings.

## Install on Windows

1. Choose **x64** for Intel/AMD PCs or **ARM64** for Windows on Arm. Standard is recommended for most users.
2. Extract the **entire ZIP** into a writable folder, then run **EzySlides.exe**. Keep the **App** folder beside it. No installer or administrator rights are required.
3. Application executables are **unsigned**; Windows or organizational policies may warn or block execution. Do not disable system security protections.

**Standard** stores playlists, imported media, and settings in `%LOCALAPPDATA%\EzySlides`. **Portable** stores them in `EzySlidesData` beside EzySlides.exe. Keep `EzySlides.exe`, `App`, `EzySlidesData`, and `ezyslides-portable.flag` together; the folder must be writable.

## Manual updates and backups

Quit EzySlides and use **Share Playlist** to back up important playlists before updating.

- **Mac:** replace the app in Applications; its existing app-container library remains.
- **Windows Standard:** extract the new package to a fresh folder and launch it; the per-user library remains.
- **Windows Portable:** copy your existing `EzySlidesData` folder into the freshly extracted Portable folder **before launching**. Move the whole folder to transfer the app and library. Deleting that folder also deletes its library.

Updates are manual; there is no automatic updater. Development and installed-package profiles are separate; use playlist export/import to transfer data between profiles.

## Verify your download

Download the matching platform checksum file. In Terminal or PowerShell, calculate the package hash and compare it with that file; it must match exactly.

Mac:

```sh
shasum -a 256 "EzySlides-0.3.1-macOS-ARM64.dmg"
```

Windows PowerShell:

```powershell
Get-FileHash .\EzySlides-0.3.1-Windows-x64.zip -Algorithm SHA256
```

## Help and notices

For tutorials and installation guidance, visit the website. For support, email **ezyslides.19dy2@aleeas.com** with your OS, app version, and reproduction steps. Do not send private media or playlists unless specifically needed and agreed. GitHub Issues are disabled.

[Website tutorials](https://ezyslides.epgem.workers.dev/support/) · [Release notes](RELEASE-NOTES-0.3.1.md) · [Apple opening instructions](https://support.apple.com/en-us/102445) · [Third-party notices](THIRD_PARTY_NOTICES.txt)
