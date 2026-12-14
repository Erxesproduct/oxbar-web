'use client';

import { ShoppingCart } from 'lucide-react';
import { getDiscountPercent, type Product } from '@/data/catalog';
import { formatMNT } from '@/lib/erxes';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onSelect, onAddToCart }: ProductCardProps) {
  const discountPct = getDiscountPercent(product);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/80 bg-white/95 shadow-xs transition-all hover:-translate-y-0.5 hover:border-violet-400 hover:bg-white hover:shadow-lg">
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="relative aspect-square w-full cursor-pointer overflow-hidden bg-zinc-50 p-4 text-left"
      >
        <div className="absolute top-3 left-3 z-10 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-zinc-950/90 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-xs">
            {product.puffs}
          </span>
          {discountPct && (
            <span className="rounded-full bg-rose-600 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-xs">
              -{discountPct}%
            </span>
          )}
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </button>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-[11px] text-zinc-500">
          <span className="font-semibold text-violet-700">{product.series}</span>
          <span className="font-mono text-[10px] text-zinc-400">{product.sku}</span>
        </div>

        <button
          type="button"
          onClick={() => onSelect(product)}
          className="mt-1 cursor-pointer text-left"
        >
          <h3 className="line-clamp-2 text-sm font-bold text-zinc-950 group-hover:text-violet-700">
            {product.name}
          </h3>
        </button>

        <div className="mt-auto pt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-extrabold text-zinc-950">
              {formatMNT(product.priceMnt)}
            </span>
            {product.originalPriceMnt && (
              <span className="text-xs text-zinc-400 line-through">
                {formatMNT(product.originalPriceMnt)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-zinc-950 px-3 py-2.5 text-xs font-bold text-white transition-colors hover:bg-violet-700"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            <span>Сагсанд нэмэх</span>
          </button>
        </div>
      </div>
    </article>
  );
}
