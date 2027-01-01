const { readdirSync } = require('node:fs');
const { spawnSync } = require('node:child_process');
const path = require('node:path');
for (const test of readdirSync(__dirname).filter(n => n.endsWith('.cjs') && n !== 'run.cjs').sort()) {
  const result = spawnSync(process.execPath, [path.join(__dirname, test), 'dist/powerloop-extra.js'], {
    stdio: 'inherit',
    env: { ...process.env, TZ: 'UTC' }
  });
  if (result.status !== 0) process.exit(result.status || 1);
}
