import { readFileSync } from 'fs';
import { join } from 'path';

/** apps/api/package.json: one level above src/ (dev, tests) and dist/ (build, prod image). */
export const PACKAGE_JSON_PATH = join(__dirname, '..', 'package.json');

/** Reads the API's version from its package.json; 'unknown' when the file or field is missing. */
export function readVersion(path: string = PACKAGE_JSON_PATH): string {
  try {
    const pkg = JSON.parse(readFileSync(path, 'utf8')) as { version?: unknown };
    return typeof pkg.version === 'string' && pkg.version.trim() !== '' ? pkg.version : 'unknown';
  } catch {
    return 'unknown';
  }
}
