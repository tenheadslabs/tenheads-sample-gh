import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { configureApp } from '../src/main';

describe('Items API (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    configureApp(app);
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('GET /api/health returns ok with the version from package.json', () =>
    request(app.getHttpServer()).get('/api/health').expect(200).expect((res) => {
      expect(res.body).toEqual({ status: 'ok', version: '0.1.0' });
    }));

  it('POST /api/items creates an item and GET returns it', async () => {
    const created = await request(app.getHttpServer()).post('/api/items').send({ name: 'Widget' }).expect(201);
    await request(app.getHttpServer()).get(`/api/items/${created.body.id}`).expect(200).expect((res) => {
      expect(res.body.name).toBe('Widget');
    });
  });

  it('POST /api/items rejects an empty name with 400', () =>
    request(app.getHttpServer()).post('/api/items').send({ name: '' }).expect(400));

  it('POST /api/items rejects unknown fields with 400', () =>
    request(app.getHttpServer()).post('/api/items').send({ name: 'X', extra: 1 }).expect(400));

  it('POST /api/items rejects a duplicate with 409', async () => {
    await request(app.getHttpServer()).post('/api/items').send({ name: 'Dup' }).expect(201);
    await request(app.getHttpServer()).post('/api/items').send({ name: 'dup' }).expect(409);
  });

  it('GET /api/items/:id rejects a non-UUID with 400', () =>
    request(app.getHttpServer()).get('/api/items/not-a-uuid').expect(400));
});
