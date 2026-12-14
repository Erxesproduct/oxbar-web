import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BRAND } from '@/data/brand';

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-zinc-800 bg-zinc-950 text-zinc-300">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-10">
        <div>
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={BRAND.logoUrl}
              alt={BRAND.name}
              className="h-10 w-10 rounded-xl border border-zinc-700 object-cover"
            />
            <div>
              <div className="text-sm font-extrabold text-white">{BRAND.name}</div>
              <div className="text-xs text-emerald-400">Албан ёсны онлайн дэлгүүр · 18+</div>
            </div>
          </div>

          <p className="mt-3 max-w-xs text-xs leading-relaxed text-zinc-400">
            {BRAND.ageNotice}
          </p>

          <div className="mt-5 flex items-center gap-2.5 text-xs font-semibold">
            <a
              href={BRAND.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-zinc-200 transition-colors hover:border-violet-400 hover:text-violet-300"
            >
              Facebook
            </a>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-zinc-200 transition-colors hover:border-violet-400 hover:text-violet-300"
            >
              Instagram
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold tracking-wider text-white uppercase">
            Ангилал
          </h3>
          <ul className="mt-3.5 space-y-2 text-xs text-zinc-400">
            <li>
              <Link href="/products?category=magic-maze-2" className="hover:text-white">
                MAGIC MAZE 2 - 30K соролттой
              </Link>
            </li>
            <li>
              <Link href="/products?category=g8000" className="hover:text-white">
                G8000 - 8000 соролттой
              </Link>
            </li>
            <li>
              <Link href="/products?category=bundles" className="hover:text-white">
                Багцалсан сонголтууд (PRO SET)
              </Link>
            </li>
            <li>
              <Link href="/products?category=mini2200" className="hover:text-white">
                MINI2200 - 2200 соролттой
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold tracking-wider text-white uppercase">
            Холбоо барих
          </h3>
          <ul className="mt-3.5 space-y-2.5 text-xs text-zinc-400">
            <li className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="font-semibold text-white hover:text-emerald-300"
              >
                {BRAND.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              <a href={`mailto:${BRAND.email}`} className="hover:text-white">
                {BRAND.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
              <span>{BRAND.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-zinc-900">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 px-4 py-4 text-[11px] text-zinc-500 sm:flex-row sm:px-6 lg:px-10">
          <span>
            © 2026 {BRAND.name} ({BRAND.domain})
          </span>
          <span>QPay · eBarimt · PickPack · erxes 3.0</span>
        </div>
      </div>
    </footer>
  );
}
