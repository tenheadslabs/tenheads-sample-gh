export interface Item {
  id: string;
  name: string;
  createdAt: string;
}

export function apiUrl(path: string, base = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001'): string {
  return `${base.replace(/\/+$/, '')}/api/${path.replace(/^\/+/, '')}`;
}

export async function fetchItems(fetcher: typeof fetch = fetch): Promise<Item[]> {
  const res = await fetcher(apiUrl('items'), { cache: 'no-store' });
  if (!res.ok) throw new Error(`Failed to load items (${res.status})`);
  return res.json();
}
