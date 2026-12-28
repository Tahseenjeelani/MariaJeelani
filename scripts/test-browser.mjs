import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { brotliDecompressSync } from 'node:zlib';
import { execFileSync, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const env = { ...process.env };

if (process.platform === 'linux' && !env.PLAYWRIGHT_CHROMIUM_EXECUTABLE) {
  const chromium = require('@sparticuz/chromium');
  env.PLAYWRIGHT_CHROMIUM_EXECUTABLE = await chromium.executablePath();
  const packageRoot = path.resolve(path.dirname(require.resolve('@sparticuz/chromium')), '../..');
  const libRoot = path.join(os.tmpdir(), 'jmt-browser-libs');
  if (!fs.existsSync(path.join(libRoot, 'lib/libnspr4.so'))) {
    fs.mkdirSync(libRoot, { recursive: true });
    const archive = path.join(libRoot, 'al2023.tar');
    fs.writeFileSync(
      archive,
      brotliDecompressSync(fs.readFileSync(path.join(packageRoot, 'bin/al2023.tar.br'))),
    );
    execFileSync('tar', ['-xf', archive, '-C', libRoot]);
  }
  env.LD_LIBRARY_PATH = [path.join(libRoot, 'lib'), env.LD_LIBRARY_PATH].filter(Boolean).join(':');
}

const result = spawnSync(
  process.execPath,
  [require.resolve('@playwright/test/cli'), 'test', ...process.argv.slice(2)],
  { stdio: 'inherit', env },
);
process.exit(result.status ?? 1);
