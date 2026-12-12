# 🎧 `mc.petabyte.live` — Dedicated Server Setup (Forge 1.20.1)

Dedicated pure **Minecraft Forge `47.4.20`** (`1.20.1`, Java 17 / Java 21) server specification for **PETABYTE.live** in-game DJ shows.

## 1. Server-Only Companion Mods (`mods/`)
Install alongside the `"side": "both"` mods from [`../mods.json`](../mods.json):
- **`PetablocksTelemetry-Forge-1.20.1-1.9.0.jar`** (built from `petablocks-telemetry-mod` -> `forge-1.20.1/build/libs/`)
- **LuckPerms (Forge 1.20.1)** — permissions & groups synced via `pb-auth` / `pb-bot`
- **FTB Essentials** + **FTB Library** (Forge 1.20.1) — `/spawn`, `/warp`, `/tp`, `/fly`, and staff show controls
- **FLAN** (Forge 1.20.1) — server-side stage & venue region protection (zero client mod required)

## 2. Telemetry Configuration (`config/petablocks-telemetry.json`)
```json
{
  "enabled": true,
  "serverId": "petabyte-live",
  "serverName": "PETABYTE.live",
  "gatewayUrl": "wss://admin-api.petablocks.com/ws/servers/bridge",
  "apiSecretToken": "YOUR_SECRET_AUTHENTICATION_TOKEN",
  "telemetryIntervalSeconds": 2,
  "enableRemoteCommands": true,
  "enableChatLogging": true,
  "enableModSpecificMetrics": false,
  "reconnectBackoffInitialSeconds": 5,
  "reconnectBackoffMaxSeconds": 60,
  "enableCreateDisplaySources": false
}
```

## 3. Networking & Ports
| Protocol / Service | Port | Notes |
| :--- | :--- | :--- |
| **Minecraft Game Traffic** | `25565/tcp` | Public (or SRV `_minecraft._tcp.mc.petabyte.live`) |
| **Simple Voice Chat** | `24454/udp` | Public UDP; set `voice_host=mc.petabyte.live:24454` in `config/voicechat/voicechat-server.properties` |
| **Theatrical — Art-Net** | `6454/udp` | Route over private VPN / WireGuard / Tailscale between DJ booth and server host |
| **Theatrical — sACN (E1.31)** | `5568/udp` | Route over private VPN / WireGuard / Tailscale between DJ booth and server host |
