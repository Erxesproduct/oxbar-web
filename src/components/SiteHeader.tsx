'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { BRAND } from '@/data/brand';

const NAV_LINKS = [
  { href: '/', label: 'Нүүр' },
  { href: '/products', label: 'Бүтээгдэхүүн' },
  { href: '/about', label: 'Бидний тухай' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { totalItems, openCart } = useStore();

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BRAND.logoUrl}
            alt={BRAND.name}
            className="h-9 w-9 rounded-xl border border-zinc-200 object-cover"
          />
          <div>
            <div className="flex items-center gap-1.5 text-sm font-extrabold tracking-tight text-zinc-950">
              <span>OXBAR MONGOLIA</span>
              <span className="rounded-md bg-zinc-950 px-1.5 py-0.5 text-[10px] font-bold text-emerald-400">
                18+
              </span>
            </div>
            <div className="text-[11px] font-medium text-violet-700">
              Official Store · oxbar.mn
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Үндсэн цэс">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-zinc-950 text-white'
                    : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={openCart}
          className="relative inline-flex cursor-pointer items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-violet-700"
        >
          <ShoppingBag className="h-4 w-4 text-emerald-400" />
          <span>Сагс</span>
          {totalItems > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-400 px-1.5 text-[11px] font-extrabold text-zinc-950">
              {totalItems}
            </span>
          )}
        </button>
      </div>

      <nav
        className="flex items-center gap-1.5 border-t border-zinc-100 px-4 py-2 md:hidden"
        aria-label="Мобайл цэс"
      >
        {NAV_LINKS.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                active ? 'bg-zinc-950 text-white' : 'text-zinc-600'
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
