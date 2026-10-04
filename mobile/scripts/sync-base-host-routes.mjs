#!/usr/bin/env node
/**
 * `@base/base` app/ 아래 feature host 라우트 복사.
 * Git은 symlink 경로 stage 불가 → 소스는 `apps/<feature>/host/` 만 커밋.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const mobileRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const baseAppDir = path.join(mobileRoot, 'apps/base/app');
const manifestPath = path.join(mobileRoot, 'apps/base/host.routes.json');

function removePath(p) {
  if (!fs.existsSync(p)) {
    return;
  }
  const stat = fs.lstatSync(p);
  if (stat.isSymbolicLink()) {
    fs.unlinkSync(p);
    return;
  }
  fs.rmSync(p, { recursive: true, force: true });
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const stackHosts = manifest.stackHosts ?? [];

for (const { segment, hostPath } of stackHosts) {
  const destPath = path.join(baseAppDir, segment);
  const sourceAbs = path.resolve(baseAppDir, hostPath);

  if (!fs.existsSync(sourceAbs)) {
    console.warn(`[sync-base-host-routes] skip ${segment}: missing ${sourceAbs}`);
    continue;
  }

  removePath(destPath);
  fs.cpSync(sourceAbs, destPath, { recursive: true });
  console.log(`[sync-base-host-routes] copied ${sourceAbs} -> ${destPath}`);
}

for (const segment of manifest.pruneSegments ?? []) {
  const destPath = path.join(baseAppDir, segment);
  if (!fs.existsSync(destPath)) {
    continue;
  }
  removePath(destPath);
  console.log(`[sync-base-host-routes] removed ${destPath}`);
}
