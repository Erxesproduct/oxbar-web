'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Flame,
  Package,
  Percent,
  Sparkles,
  Zap,
} from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { useStore } from '@/context/StoreContext';
import { BRAND } from '@/data/brand';
import { CATEGORIES, PRODUCTS, type CategoryId } from '@/data/catalog';
import { formatMNT } from '@/lib/erxes';

const CATEGORY_CARDS: Array<{
  id: Exclude<CategoryId, 'all'>;
  icon: typeof Zap;
}> = [
  { id: 'magic-maze-2', icon: Sparkles },
  { id: 'g8000', icon: Flame },
  { id: 'bundles', icon: Package },
  { id: 'mini2200', icon: Zap },
];

export default function HomePage() {
  const { addToCart, setSelectedProduct } = useStore();

  const discountedRow = PRODUCTS.filter((p) =>
    Boolean(p.originalPriceMnt && p.originalPriceMnt > p.priceMnt),
  );

  const featuredRow = PRODUCTS.slice(0, 4);

  const heroProducts = [
    PRODUCTS.find((p) => p.id === 'oxbar-590623') ?? PRODUCTS[0],
    PRODUCTS.find((p) => p.id === 'oxbar-490481') ?? PRODUCTS[2],
  ];

  return (
    <main className="pb-16">
      {/* Dark Cyber-Luxury Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-zinc-950 via-violet-950 to-slate-950 text-white">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-violet-600/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-emerald-400/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-[1440px] items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-10 lg:py-20">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-bold text-emerald-300">
              <span>OXBAR MONGOLIA · 18+</span>
              <span className="text-zinc-500">•</span>
              <span>PickPack 24–48 цаг</span>
            </span>

            <h1 className="mt-4 text-3xl leading-tight font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Magic Maze 2 —{' '}
              <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-violet-300 bg-clip-text text-transparent">
                30,000 соролт
              </span>{' '}
              ухаалаг дэлгэцтэй
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-violet-100/85 sm:text-base">
              Соролтын хүч болон шаталтын хэмжээг хүссэнээрээ тохируулах Magic Maze 2,
              хүзүүний зүүлттэй G8000 болон хэмнэлттэй PRO SET багцыг QPay, eBarimt-тай
              шууд захиалаарай.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-6 py-3.5 text-sm font-extrabold text-zinc-950 shadow-lg shadow-emerald-400/20 transition-colors hover:bg-emerald-300"
              >
                <span>Бүх бүтээгдэхүүн ({PRODUCTS.length})</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#discounted"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
              >
                <Percent className="h-4 w-4 text-rose-400" />
                <span>Багц &amp; Хямдрал</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            {heroProducts.map((item) => (
              <div
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-white/15 bg-white/10 p-4 shadow-xl backdrop-blur-md transition-all hover:border-emerald-300/60 hover:bg-white/15"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-violet-600 px-2.5 py-0.5 text-[10px] font-bold text-white">
                    {item.badge}
                  </span>
                  <span className="font-mono text-[11px] text-emerald-200/90">
                    {item.sku}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProduct(item)}
                  className="my-3.5 flex aspect-square w-full cursor-pointer items-center justify-center rounded-2xl bg-white p-3"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </button>

                <h2 className="line-clamp-1 text-xs font-bold text-white">
                  {item.name}
                </h2>
                <div className="mt-2.5 flex items-center justify-between">
                  <span className="text-base font-extrabold text-emerald-300">
                    {formatMNT(item.priceMnt)}
                  </span>
                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="cursor-pointer rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-zinc-950 transition-colors hover:bg-emerald-300"
                  >
                    + Сагс
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto mt-10 max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-extrabold text-zinc-950 sm:text-2xl">
            Цувралаар сонгох
          </h2>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white/90 px-4 py-2 text-xs font-bold text-zinc-900 shadow-xs transition-colors hover:border-violet-700 hover:text-violet-700"
          >
            <span>Бүгдийг үзэх</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORY_CARDS.map(({ id, icon: Icon }) => {
            const cat = CATEGORIES.find((c) => c.id === id);
            if (!cat) return null;
            const count = PRODUCTS.filter((p) => p.categoryId === id).length;
            return (
              <Link
                key={id}
                href={`/products?category=${id}`}
                className="group flex items-center gap-3.5 rounded-2xl border border-white/80 bg-white/85 p-4 shadow-xs backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-violet-500 hover:bg-white hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700 transition-colors group-hover:bg-violet-700 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold text-zinc-950 group-hover:text-violet-800">
                    {cat.shortName}
                  </div>
                  <div className="mt-0.5 text-[11px] text-zinc-500">
                    {count > 0 ? `${count} бэлэн бараа` : 'Удахгүй нэмэгдэнэ'}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Catalog Row */}
      <section className="mx-auto mt-12 max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-extrabold text-zinc-950 sm:text-2xl">
            Онцлох бүтээгдэхүүн
          </h2>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white/90 px-4 py-2 text-xs font-bold text-zinc-900 shadow-xs transition-colors hover:border-violet-700 hover:text-violet-700"
          >
            <span>Бүгдийг үзэх</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredRow.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={setSelectedProduct}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </section>

      {/* Discounted & Bundles Row */}
      <section
        id="discounted"
        className="mx-auto mt-12 max-w-[1440px] px-4 sm:px-6 lg:px-10"
      >
        <div className="rounded-3xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-md sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase">
                <Percent className="h-3 w-3" />
                Хямдрал
              </span>
              <h2 className="text-xl font-extrabold text-zinc-950 sm:text-2xl">
                Хямдралтай багц &amp; G8000 цуврал
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-4 py-2 text-xs font-bold text-rose-600 transition-colors hover:bg-rose-600 hover:text-white"
            >
              <span>Бүгдийг үзэх</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {discountedRow.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={setSelectedProduct}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Official Store Campaign Banner */}
      <section className="mx-auto mt-12 max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-950 shadow-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BRAND.heroBannerUrl}
            alt="Oxbar Mongolia Campaign"
            className="h-52 w-full object-cover sm:h-72 lg:h-80"
            loading="lazy"
          />
        </div>
      </section>
    </main>
  );
}
