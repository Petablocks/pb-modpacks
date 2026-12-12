#!/usr/bin/env node
// Builds dist/PETABYTE.live-<version>.mrpack, dist/launcher-manifest-petabytelive.json,
// and dist/CHANGELOG.md from petabyte-live/mods.json and petabyte-live/overrides/.

import { readFile, writeFile, rm, mkdir, cp } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';

const PACK_DIR = resolve(fileURLToPath(new URL('..', import.meta.url)));
const ROOT = resolve(PACK_DIR, '..');
const checkOnly = process.argv.includes('--check');

function sideToEnv(side) {
  if (side === 'client') return { client: 'required', server: 'unsupported' };
  if (side === 'server') return { client: 'unsupported', server: 'required' };
  return { client: 'required', server: 'required' };
}

const manifest = JSON.parse(await readFile(join(PACK_DIR, 'mods.json'), 'utf8'));
const { name, version, minecraft, loader, forge, tagPrefix, mods } = manifest;

if (!name || !version || !minecraft || loader !== 'forge' || !forge || !Array.isArray(mods) || mods.length === 0) {
  throw new Error('Invalid petabyte-live/mods.json header metadata.');
}

const files = [];
const launcherMods = [];

for (const mod of mods) {
  if (!mod.slug || !mod.path?.startsWith('mods/') || !mod.url?.startsWith('https://cdn.modrinth.com/')) {
    throw new Error(`Invalid mod entry in mods.json: ${JSON.stringify(mod)}`);
  }
  if (!/^[a-f0-9]{40}$/i.test(mod.sha1) || !/^[a-f0-9]{128}$/i.test(mod.sha512) || !(mod.size > 0)) {
    throw new Error(`Invalid checksums or size for ${mod.slug}`);
  }

  files.push({
    path: mod.path,
    hashes: {
      sha1: mod.sha1,
      sha512: mod.sha512,
    },
    env: sideToEnv(mod.side),
    downloads: [mod.url],
    fileSize: mod.size,
  });

  if (mod.side !== 'server') {
    launcherMods.push({
      slug: mod.slug,
      path: mod.path,
      url: mod.url,
      sha1: mod.sha1,
      sha512: mod.sha512,
      size: mod.size,
      category: mod.category ?? 'misc',
      optional: mod.optional === true,
      default: mod.default !== false,
      notes: mod.notes ?? '',
    });
  }
}

// Verify removed pre-release jar/config are absent from overrides
const forbiddenOverride = join(
  PACK_DIR,
  'overrides',
  'mods',
  'theatrical_realistic_pack-v.0.15.22+mc.1.20.1-pre-release-timed-until-2026-09-27.jar',
);
if (existsSync(forbiddenOverride)) {
  throw new Error('Expired theatrical_realistic_pack pre-release jar must not be present in overrides/mods.');
}

if (checkOnly) {
  console.log(`Verified ${name} v${version}: ${mods.length} client/shared mods (${loader} ${forge} / MC ${minecraft}).`);
  process.exit(0);
}

files.sort((a, b) => a.path.localeCompare(b.path));
launcherMods.sort((a, b) => a.path.localeCompare(b.path));

const distDir = join(ROOT, 'dist');
const stageDir = join(distDir, 'stage-live');
await rm(stageDir, { recursive: true, force: true });
await mkdir(stageDir, { recursive: true });

const overridesSrc = join(PACK_DIR, 'overrides');
if (existsSync(overridesSrc)) {
  await cp(overridesSrc, join(stageDir, 'overrides'), { recursive: true });
}

const indexJson = {
  formatVersion: 1,
  game: 'minecraft',
  versionId: version,
  name,
  summary: 'Official PETABYTE.live Minecraft Live DJ Show Experience (Forge 1.20.1)',
  files,
  dependencies: {
    forge,
    minecraft,
  },
};

await writeFile(join(stageDir, 'modrinth.index.json'), JSON.stringify(indexJson, null, 2) + '\n', 'utf8');

const mrpackName = `PETABYTE.live-${version}.mrpack`;
const outPack = join(distDir, mrpackName);
await rm(outPack, { force: true });

if (process.platform === 'win32') {
  const psScript = `
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem
$stage = [IO.Path]::GetFullPath($env:STAGE_DIR)
$out = [IO.Path]::GetFullPath($env:OUT_PACK)
$fs = [IO.File]::Open($out, [IO.FileMode]::Create)
$zip = New-Object IO.Compression.ZipArchive($fs, [IO.Compression.ZipArchiveMode]::Create)
Get-ChildItem -Path $stage -Recurse -File | ForEach-Object {
  $rel = $_.FullName.Substring($stage.Length + 1).Replace('\\', '/')
  [IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $_.FullName, $rel, [IO.Compression.CompressionLevel]::Optimal) | Out-Null
}
$zip.Dispose()
$fs.Close()
`;
  execFileSync('powershell', ['-NoProfile', '-Command', psScript], {
    stdio: 'inherit',
    env: { ...process.env, STAGE_DIR: stageDir, OUT_PACK: outPack },
  });
} else {
  execFileSync('zip', ['-r', '-q', outPack, '.'], { cwd: stageDir, stdio: 'inherit' });
}

await rm(stageDir, { recursive: true, force: true });

const packBytes = await readFile(outPack);
const mrpackSha256 = crypto.createHash('sha256').update(packBytes).digest('hex');

const tag = `${tagPrefix}${version}`;
const launcherManifest = {
  formatVersion: 2,
  version,
  name,
  minecraft,
  loader,
  forge,
  neoforge: '',
  mrpackUrl: `https://github.com/Petablocks/pb-modpacks/releases/download/${tag}/${mrpackName}`,
  mrpackSha256,
  mrpackSize: packBytes.length,
  mods: launcherMods,
};

await writeFile(
  join(distDir, 'launcher-manifest-petabytelive.json'),
  JSON.stringify(launcherManifest, null, 2) + '\n',
  'utf8',
);
await cp(join(PACK_DIR, 'CHANGELOG.md'), join(distDir, 'CHANGELOG-petabytelive.md'));

console.log(`Built ${outPack} (${packBytes.length} bytes, sha256=${mrpackSha256})`);
console.log(`Built ${join(distDir, 'launcher-manifest-petabytelive.json')} (${launcherMods.length} mods)`);
