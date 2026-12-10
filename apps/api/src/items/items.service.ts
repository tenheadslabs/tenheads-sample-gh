import { ConflictException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Item, ITEMS_REPOSITORY, ItemsRepository } from './items.repository';

@Injectable()
export class ItemsService {
  constructor(@Inject(ITEMS_REPOSITORY) private readonly repo: ItemsRepository) {}

  list(): Promise<Item[]> {
    return this.repo.list();
  }

  async get(id: string): Promise<Item> {
    const item = await this.repo.get(id);
    if (!item) throw new NotFoundException(`Item ${id} not found`);
    return item;
  }

  async create(name: string): Promise<Item> {
    const trimmed = name.trim();
    const existing = await this.repo.list();
    if (existing.some((i) => i.name.toLowerCase() === trimmed.toLowerCase())) {
      throw new ConflictException(`An item named "${trimmed}" already exists`);
    }
    return this.repo.create(trimmed);
  }
}
