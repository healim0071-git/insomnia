/**
 * scripts/generate_independent_community_pages.js
 * Delegates cleanly to scripts/sync_insomnia_hub.js (zero D:/autonerve hardcoding, per-category safe).
 */
const { execFileSync } = require('child_process');
const path = require('path');

execFileSync(process.execPath, [path.join(__dirname, 'sync_insomnia_hub.js'), ...process.argv.slice(2)], {
  stdio: 'inherit'
});
