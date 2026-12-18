// Writes www/site.js (the host the offline page returns to) from WR_HOST, the same
// variable capacitor.config.ts reads. Run through `npm run sync`.
import { writeFileSync } from 'node:fs';

const host = new URL(process.env.WR_HOST ?? 'https://webresume.live');
writeFileSync(new URL('../www/site.js', import.meta.url), `window.WR_SITE = ${JSON.stringify(host.origin)};\n`);
console.log(`site: ${host.origin}`);
