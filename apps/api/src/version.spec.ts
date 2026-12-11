import { mkdtempSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
import { PACKAGE_JSON_PATH, readVersion } from './version';

describe('readVersion', () => {
  let dir: string;

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'api-version-'));
  });

  afterEach(() => {
    rmSync(dir, { recursive: true, force: true });
  });

  it('points at apps/api/package.json by default', () => {
    expect(PACKAGE_JSON_PATH).toBe(join(__dirname, '..', 'package.json'));
  });

  it('reads the version field of the given package.json', () => {
    const path = join(dir, 'package.json');
    writeFileSync(path, JSON.stringify({ name: 'api', version: '1.2.3' }));
    expect(readVersion(path)).toBe('1.2.3');
  });

  it('returns unknown when the version field is missing', () => {
    const path = join(dir, 'package.json');
    writeFileSync(path, JSON.stringify({ name: 'api' }));
    expect(readVersion(path)).toBe('unknown');
  });

  it('returns unknown when the version is empty', () => {
    const path = join(dir, 'package.json');
    writeFileSync(path, JSON.stringify({ version: ' ' }));
    expect(readVersion(path)).toBe('unknown');
  });

  it('returns unknown when the file does not exist', () => {
    expect(readVersion(join(dir, 'missing.json'))).toBe('unknown');
  });

  it('returns unknown when the file is not valid JSON', () => {
    const path = join(dir, 'package.json');
    writeFileSync(path, '{ not json');
    expect(readVersion(path)).toBe('unknown');
  });
});
