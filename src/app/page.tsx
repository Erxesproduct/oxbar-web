import { BRAND } from '@/data/brand';

export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      <h1 className="text-3xl font-extrabold">{BRAND.name}</h1>
      <p className="mt-2 text-sm text-zinc-600">{BRAND.tagline}</p>
    </main>
  );
}
