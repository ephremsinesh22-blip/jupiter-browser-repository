# Jupiter Browser

Jupiter Browser is an Electron desktop browser built around Chromium. It includes browser tabs, bookmarks, a customizable start page, Jupiter Search, Jupiter Arcade, and Jupiter Studio. This repository contains the app source and build configuration.

## What’s included

- Browser tabs, address and search bars, bookmarks, downloads, right-click save options for media, and session restore settings.
- Search choices for Jupiter Search, Google, Opera/Opera GX search, Brave Search, Bing, and DuckDuckGo.
- Jupiter Search web results through community-run SearXNG services. It works without a search API key; availability of public services can vary. An optional local index crawls up to 120 pages from a site you add and follows that site’s `robots.txt` rules.
- An optional AI Council that compares four to six hosted models through OpenRouter. It requires an OpenRouter API key; questions and search snippets are sent to OpenRouter and the selected model providers. Model access, limits, and prices depend on your provider account.
- Built-in themes, Jupiter and moon-inspired themes, and custom named color themes.
- Jupiter Arcade with 14 offline games and personal best scores.
- In-browser ROM emulation for Game Boy, Game Boy Color, Game Boy Advance, Nintendo DS, and PlayStation 1. Four homebrew games are included; game ROMs are not. EmulatorJS and core notices are in [the third-party notices](app/assets/emulatorjs/THIRD-PARTY-NOTICES.md), and homebrew credits and licenses are in [the ROM folder](app/assets/homebrew-roms/README.txt).
- Jupiter Studio for HTML, JavaScript, CSS, JSON, Python, and plain text. Web previews run in a sandbox without network access. Running Python requires Python 3 installed on the computer; Pygame also needs to be installed in that Python environment. Python programs run with the current OS account’s normal file and network access, so only run code you trust.
- Ad and known tracker request blocking, a per-page blocked-request summary, permission prompts, phishing and malware domain warnings, and lookalike-domain warnings. These are extra protections, not a full Safe Browsing replacement, malware scanner, or guarantee against tracking and phishing.

The Windows package also includes optional console emulator applications for some systems. These programs and their setup are Windows-specific; they are not included in the macOS or Linux packages. The in-browser emulators listed above are the supported ROM systems on all desktop platforms. Jupiter does not include commercial game ROMs or other console firmware. The current personal Windows build contains the user-supplied PS1 BIOS at `app/assets/emulatorjs/psx-bios/scph1001.bin`; check that you have the rights needed before sharing or redistributing a build containing it. The external-browser button opens the current page in Microsoft Edge on Windows and the system default browser on macOS/Linux.

## Run from source

Install Node.js, then install the desktop app dependencies from the repository root:

```sh
npm --prefix app install
npm start
```

On Windows, `JupiterBrowser.bat` is also available as a launcher. User profiles and browser data stay in the OS user’s Jupiter application-data folder; they are separate from the app executable/package.

## Build packages

Run the platform target from this repository root. Build dependencies are installed under `app/` as shown above.

```sh
# Windows installer
npm run dist:win

# macOS DMG and ZIP
npm run dist:mac

# Linux AppImage and Debian package
npm run dist:linux
```

Artifacts are written to `dist/`. The macOS and Linux targets use the same browser source but should be built and checked in their respective OS environments. macOS builds can be used unsigned for local development; signing and notarization for public distribution require Apple developer credentials.

### Windows app releases and automatic updates

The workflow in `.github/workflows/release.yml` builds a per-user Windows installer whenever a change reaches the `main` branch. It publishes the installer as `JupiterBrowser-Setup.exe`, plus `latest.yml` and its blockmap, to the GitHub Releases page configured in `app/release-config.json`. The installer filename and lower-left installer branding stay the same across releases while update metadata keeps the internal version needed for safe updates. GitHub Actions uses the repository's built-in token and does not need a personal access token.

The repository must contain Jupiter's source code and workflow. The first release can be started by pushing the source to `main`. Future source pushes create releases automatically. Rerunning a failed workflow updates the release for that run.

Users install the generated NSIS installer. Jupiter checks GitHub Releases in the background, downloads new builds, and offers a relaunch button. After restart, it says Jupiter has updated. Its app title and About panel omit version numbers.

For a local installer build, run `npm run dist:installer`. Set `JUPITER_UPDATE_URL` before building only when configuring another HTTPS release feed.

For the single-file Windows launcher, run this from PowerShell:

```powershell
npm run dist:single
```

That script writes a versioned `JupiterBrowser-<version>.exe` in the repository root. It is Windows-only; it does not produce macOS or Linux packages.

## Profiles and privacy

Create or switch profiles with the profile button. Each profile stores separate cookies, logins, history, bookmarks, themes, settings, and browser downloads. Jupiter encrypts the profile when it is locked or the app closes, and decrypts it into a working directory while it is open. If Jupiter is force-closed or cannot finish locking a profile, it may preserve a recovery copy for the next unlock. There is no password reset; a forgotten profile password means its encrypted data cannot be recovered.

Profile encryption protects data at rest while a profile is locked. It does not isolate an open profile from someone who can access the same OS account. Files downloaded outside Jupiter’s profile Downloads folder are also outside profile encryption. Use separate OS accounts when people need stronger separation on a shared computer.

## Search and safety notes

Jupiter Search queries go to the community search service used for that request and may be retried with another service if one is unavailable. The optional local index is stored on this computer. AI Council use sends the question and search snippets to the selected AI providers; the council is separate from keyless web search.

Threat-domain lists are downloaded over HTTPS and checked locally against visited hostnames. The page address is not sent to list providers for a lookup. Lists and lookalike checks can miss new threats or produce false positives. Jupiter does not scan downloaded files, diagnose DNS pharming, or guarantee that every site can be opened safely. The ad and tracker blocker uses known request domains and cannot identify every tracking method. Some websites may behave differently when requests are blocked; use the site compatibility control or the per-site allow list if needed.

## Keyboard shortcuts

- `Ctrl+L` — focus the address bar
- `Ctrl+T` — open a tab
- `Ctrl+W` — close the current tab
- `Ctrl+Tab` — switch tabs
- `Ctrl+R` — reload
- `Alt+Left` / `Alt+Right` — back / forward

P.S.: If a website you wish to visit gives an error in 2 seconds, try reloading. The website will come as normal
