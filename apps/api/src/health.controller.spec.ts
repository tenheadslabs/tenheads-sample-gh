import { readFileSync } from 'fs';
import { join } from 'path';
import { HealthController } from './health.controller';

describe('HealthController', () => {
  it('reports ok with the version from apps/api/package.json', () => {
    const pkg = JSON.parse(readFileSync(join(__dirname, '..', 'package.json'), 'utf8')) as { version: string };
    expect(pkg.version).toBe('0.1.0');
    expect(new HealthController().check()).toEqual({ status: 'ok', version: pkg.version });
  });
});
