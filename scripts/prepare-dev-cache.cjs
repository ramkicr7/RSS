const { lstatSync, realpathSync, rmSync } = require('node:fs');
const { join, resolve } = require('node:path');

const project = realpathSync(resolve(__dirname, '..'));
const oneDrive = /[\\/]OneDrive(?: - [^\\/]+)?[\\/]/i;

if (process.platform === 'win32' && oneDrive.test(project)) {
  const cache = join(project, '.next-dev');
  const entry = lstatSync(cache, { throwIfNoEntry: false });

  if (entry) {
    if (!entry.isDirectory() || realpathSync(cache).toLowerCase() !== cache.toLowerCase()) {
      throw new Error('Expected .next-dev to be a local generated directory.');
    }

    // Next 13 can try to read OneDrive placeholders as symbolic links during startup.
    rmSync(cache, { recursive: true, maxRetries: 3 });
  }
}
