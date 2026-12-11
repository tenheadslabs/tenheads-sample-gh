import { Test } from '@nestjs/testing';
import { readFileSync } from 'fs';
import { join } from 'path';
import { HealthController } from './health.controller';

describe('THG #4 health endpoint version', () => {
  let controller: HealthController;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({ controllers: [HealthController] }).compile();
    controller = moduleRef.get(HealthController);
  });

  it('returns exactly status and version, no extra fields', () => {
    expect(Object.keys(controller.check()).sort()).toEqual(['status', 'version']);
  });

  it('returns status "ok"', () => {
    expect(controller.check().status).toBe('ok');
  });

  it('returns a real version string equal to apps/api/package.json, not the fallback', () => {
    const pkg = JSON.parse(readFileSync(join(__dirname, '..', 'package.json'), 'utf8')) as { version: string };
    const { version } = controller.check();
    expect(typeof version).toBe('string');
    expect(version).not.toBe('unknown');
    expect(version).toBe(pkg.version);
  });

  it('is mounted as GET on the health route', () => {
    expect(Reflect.getMetadata('path', HealthController)).toBe('health');
    expect(Reflect.getMetadata('path', HealthController.prototype.check)).toBe('/');
    expect(Reflect.getMetadata('method', HealthController.prototype.check)).toBe(0);
  });
});
