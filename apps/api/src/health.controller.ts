import { Controller, Get } from '@nestjs/common';
import { readVersion } from './version';

const VERSION = readVersion();

@Controller('health')
export class HealthController {
  @Get()
  check() {
    return { status: 'ok', version: VERSION };
  }
}
