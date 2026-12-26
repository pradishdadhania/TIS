import { existsSync } from 'node:fs';
if (existsSync('.env')) process.loadEnvFile('.env');

const { createApp } = await import('./src/app.js');
const { seed } = await import('./src/seed.js');
const { ensureAdmin } = await import('./src/admin-account.js');
const { PORT } = await import('./src/config.js');

seed();
await ensureAdmin();
createApp().listen(PORT, () => console.log(`TIS Engine running on http://localhost:${PORT}  (admin: /admin)`));
