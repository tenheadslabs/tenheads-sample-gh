import { randomUUID } from 'node:crypto';

export interface Item {
  id: string;
  name: string;
  createdAt: string;
}

export interface ItemsRepository {
  list(): Promise<Item[]>;
  get(id: string): Promise<Item | undefined>;
  create(name: string): Promise<Item>;
}

export const ITEMS_REPOSITORY = Symbol('ITEMS_REPOSITORY');

/** Sample storage. Replace with a database-backed repository when the project needs one. */
export class InMemoryItemsRepository implements ItemsRepository {
  private readonly items = new Map<string, Item>();

  async list(): Promise<Item[]> {
    return [...this.items.values()].sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  }

  async get(id: string): Promise<Item | undefined> {
    return this.items.get(id);
  }

  async create(name: string): Promise<Item> {
    const item: Item = { id: randomUUID(), name, createdAt: new Date().toISOString() };
    this.items.set(item.id, item);
    return item;
  }
}
