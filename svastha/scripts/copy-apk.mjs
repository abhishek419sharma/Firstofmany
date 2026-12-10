// Copies the signed APK out of the Gradle build to release/Svastha-<version>.apk.
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import pkg from '../package.json' with { type: 'json' };

const from = new URL('../android/app/build/outputs/apk/release/app-release.apk', import.meta.url);
const dir = new URL('../release/', import.meta.url);
mkdirSync(dir, { recursive: true });
const to = new URL(`Svastha-${pkg.version}.apk`, dir);
copyFileSync(from, to);
console.log(`${to.pathname} (${(statSync(to).size / 1048576).toFixed(1)} MB)`);
