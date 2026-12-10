import { describe, expect, it, vi } from 'vitest';
import { apiUrl, fetchItems } from './api';

describe('apiUrl', () => {
  it('joins base and path with a single slash', () => {
    expect(apiUrl('/items', 'http://x:1/')).toBe('http://x:1/api/items');
  });
});

describe('fetchItems', () => {
  it('returns the items on success', async () => {
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => [{ id: '1', name: 'A', createdAt: '' }] });
    await expect(fetchItems(fetcher as unknown as typeof fetch)).resolves.toHaveLength(1);
  });

  it('throws with the status on failure', async () => {
    const fetcher = vi.fn().mockResolvedValue({ ok: false, status: 503 });
    await expect(fetchItems(fetcher as unknown as typeof fetch)).rejects.toThrow('503');
  });
});
