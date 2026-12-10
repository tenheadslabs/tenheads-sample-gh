import { ConflictException, NotFoundException } from '@nestjs/common';
import { InMemoryItemsRepository } from './items.repository';
import { ItemsService } from './items.service';

describe('ItemsService', () => {
  let service: ItemsService;

  beforeEach(() => {
    service = new ItemsService(new InMemoryItemsRepository());
  });

  it('creates an item with a trimmed name', async () => {
    const item = await service.create('  First  ');
    expect(item.name).toBe('First');
    expect(item.id).toBeDefined();
  });

  it('rejects a duplicate name regardless of case', async () => {
    await service.create('First');
    await expect(service.create('first')).rejects.toBeInstanceOf(ConflictException);
  });

  it('throws NotFound for an unknown id', async () => {
    await expect(service.get('00000000-0000-4000-8000-000000000000')).rejects.toBeInstanceOf(NotFoundException);
  });

  it('lists items in creation order', async () => {
    await service.create('A');
    await service.create('B');
    expect((await service.list()).map((i) => i.name)).toEqual(['A', 'B']);
  });
});
