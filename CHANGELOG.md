# Changelog

All notable changes to the PETABLOCKS Modpack Distribution Stream (`pb-modpacks`) are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.27.1] - 2026-12-19
### Fixed
- **Season 2 (`petablocks-s2`)**: Removed obsolete `watermedia_platform_extension-3.0.0-beta.7.jar` which caused a `NoClassDefFoundError: org/watermedia/api/platform/IPlatform` crash with WaterMedia `3.0.4` (and triggered a secondary `rechiseled` null keybinding crash on tick 1).

## [0.27.0] - 2026-12-19
### Changed
- **Season 2 (`petablocks-s2`)**: Upgraded `waterframes` to `NEOFORGE-mc1.21.1-v3.0.0-alpha.2`, `watermedia` to `3.0.4`, and `watermedia-platform-extension` to `3.0.0-beta.7` to resolve broken YouTube playback.

### Added
- Added `watermedia_binaries-3.0.4.jar` (required by WaterMedia `3.0.4`).

### Removed
- Removed `watervision-NF-mc1.21.1-v0.1.0-alpha.jar` (incompatible with WaterMedia `3.x`, only provided `/video` and `/videoclient` commands).

## [1.0.0] - 2026-12-11
### Added
- Added **PETABYTE.live (`petabyte-live`)** modpack source, overrides, server setup specification (`petabyte-live/server/README.md`), and deterministic `.mrpack` + `launcher-manifest-petabytelive.json` build pipeline (`live-v1.0.0`, Minecraft `1.20.1`, Forge `47.4.20`).
- Added `package.json` (`npm test` and `npm run build`) and `.gitignore`.

### Removed
- Removed expired pre-release `theatrical_realistic_pack` jar and config from `PETABYTE.live` overrides.

## [0.22.0] - 2026-12-09
### Added
- Initialized `CHANGELOG.md` and `GEMINI.md` for the `pb-modpacks` distribution stream repository.
- Documented `petablocks-s2` (`s2-v<version>`) and `petablocks-create2` (`create2-v<version>`) release tag schemes and manifest filenames.
