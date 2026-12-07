// node scripts/slim_web.mjs : the WEBSITE build leaves out Siraj's neural model (public/ai, ~45 MB): each new visitor would download it from the host, which is what exhausts the host's free allowance.
// The app keeps it (it is bundled in the APK, so nobody downloads it). Run after `vite build` (see the \"build\" script).
import { rmSync, existsSync } from 'node:fs';
if (existsSync('dist/ai')) { rmSync('dist/ai', { recursive: true, force: true }); console.log('dist/ai removed from the website build'); }
