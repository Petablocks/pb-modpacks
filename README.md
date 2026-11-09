# 📦 PETABLOCKS Modpack Distribution Stream

Official public release distribution channel for PETABLOCKS modpacks.

This repository decouples modpack manifest and `.mrpack` distribution from launcher binary updates, allowing continuous delivery of modpacks across both **Stable** and **Staging** channels.

## Instances & Release Tag Scheme

- **Season 2 (`petablocks-s2`)**:
  - Tags: `s2-v<version>` (e.g. `s2-v0.22.0`, `s2-v0.23.0-beta.1`)
  - Manifest: `launcher-manifest-s2.json` (and `launcher-manifest.json` for backwards compatibility)
  - Modpack: `PETABLOCKS-Season-2-<version>.mrpack`

- **Create 2 (`petablocks-create2`)**:
  - Tags: `create2-v<version>` (e.g. `create2-v1.4.0`)
  - Manifest: `launcher-manifest-create2.json`
  - Modpack: `PETABLOCKS-Create-2-<version>.mrpack`
