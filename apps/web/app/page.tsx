import { fetchItems, type Item } from '../lib/api';

export const dynamic = 'force-dynamic';

export default async function Home() {
  let items: Item[] = [];
  let error: string | undefined;
  try {
    items = await fetchItems();
  } catch (e) {
    error = e instanceof Error ? e.message : 'Unknown error';
  }

  return (
    <main>
      <h1>{'Tenheads Sample'}</h1>
      {error ? (
        <p role="alert">{error}</p>
      ) : items.length === 0 ? (
        <p>No items yet.</p>
      ) : (
        <ul>
          {items.map((i) => (
            <li key={i.id}>{i.name}</li>
          ))}
        </ul>
      )}
    </main>
  );
}
