# 📦 PETABLOCKS Modpack Distribution Stream

Official public release distribution channel for PETABLOCKS modpacks (`v1.0.0`).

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

- **PETABYTE.live (`petabyte-live`)**:
  - Server: `mc.petabyte.live` (Minecraft `1.20.1` / Forge `47.4.20`)
  - Tags: `live-v<version>` (e.g. `live-v1.0.0`)
  - Manifest: `launcher-manifest-petabytelive.json`
  - Modpack: `PETABYTE.live-<version>.mrpack`
  - Source & Server Spec: [`petabyte-live/`](./petabyte-live/) & [`petabyte-live/server/README.md`](./petabyte-live/server/README.md)

## Building `PETABYTE.live` Release Artifacts

```bash
npm test       # Validate script syntax & mod checksums
npm run build  # Build dist/PETABYTE.live-<version>.mrpack & dist/launcher-manifest-petabytelive.json
```
