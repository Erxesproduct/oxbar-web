'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Flame, Home, Package, ShoppingBag, Sparkles, Zap } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { BRAND } from '@/data/brand';

const NAV_LINKS = [
  { href: '/', label: 'Нүүр', icon: Home },
  { href: '/products', label: 'Бүтээгдэхүүн' },
  { href: '/about', label: 'Бидний тухай' },
];

const PRODUCT_SHORTCUTS = [
  { href: '/products?category=magic-maze-2', label: 'Magic Maze 2 (30K)', icon: Sparkles },
  { href: '/products?category=g8000', label: 'G8000 (8K)', icon: Flame },
  { href: '/products?category=bundles', label: 'PRO SET', icon: Package },
  { href: '/products?category=mini2200', label: 'Mini 2200', icon: Zap },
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

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Үндсэн цэс">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-zinc-950 text-white'
                    : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950'
                }`}
              >
                {Icon && <Icon className="h-3.5 w-3.5" />}
                <span>{link.label}</span>
              </Link>
            );
          })}

          <span className="mx-2 h-5 w-px bg-zinc-200" aria-hidden="true" />

          {PRODUCT_SHORTCUTS.map((shortcut) => {
            const Icon = shortcut.icon;
            return (
              <Link
                key={shortcut.href}
                href={shortcut.href}
                className="inline-flex items-center gap-1.5 rounded-xl border border-violet-200/70 bg-violet-50/80 px-3 py-1.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-violet-400 hover:bg-violet-100 hover:text-violet-950"
              >
                <Icon className="h-3.5 w-3.5 text-violet-700" />
                <span>{shortcut.label}</span>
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

      {/* Mobile / Tablet nav + product shortcuts */}
      <nav
        className="flex items-center gap-1.5 overflow-x-auto border-t border-zinc-100 px-4 py-2 lg:hidden"
        aria-label="Мобайл цэс"
      >
        {NAV_LINKS.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                active ? 'bg-zinc-950 text-white' : 'text-zinc-600'
              }`}
            >
              {link.label}
            </Link>
          );
        })}
        <span className="mx-1 h-4 w-px shrink-0 bg-zinc-200" aria-hidden="true" />
        {PRODUCT_SHORTCUTS.map((shortcut) => {
          const Icon = shortcut.icon;
          return (
            <Link
              key={shortcut.href}
              href={shortcut.href}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-violet-50 px-2.5 py-1.5 text-xs font-semibold text-violet-900"
            >
              <Icon className="h-3 w-3 text-violet-700" />
              <span>{shortcut.label}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
