import { CheckCircle2, Clock, Mail, MapPin, Phone, ShieldCheck, Truck } from 'lucide-react';
import { BRAND } from '@/data/brand';

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="rounded-3xl bg-gradient-to-br from-zinc-950 via-violet-950 to-slate-950 p-8 text-white sm:p-10">
        <span className="text-xs font-bold tracking-wider text-emerald-300 uppercase">
          Бидний тухай · 18+
        </span>
        <h1 className="mt-2 text-3xl font-extrabold">{BRAND.name}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-violet-100/85">
          {BRAND.description}
        </p>
      </div>

      <section className="mt-8 rounded-2xl border border-zinc-200 bg-white p-6">
        <h2 className="text-base font-extrabold text-zinc-950">Давуу талууд &amp; Цуврал</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {BRAND.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-xs text-zinc-700">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-700" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-zinc-200 bg-white p-6">
          <div className="flex items-center gap-2 text-zinc-950">
            <Truck className="h-5 w-5 text-violet-700" />
            <h2 className="text-base font-extrabold">PickPack хүргэлт &amp; Төлбөр</h2>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-zinc-600">
            {BRAND.deliveryPolicy}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-zinc-600">
            {BRAND.paymentPolicy}
          </p>
        </section>

        <section className="rounded-2xl border border-zinc-200 bg-white p-6">
          <div className="flex items-center gap-2 text-zinc-950">
            <ShieldCheck className="h-5 w-5 text-emerald-600" />
            <h2 className="text-base font-extrabold">Баталгаа &amp; Насны хязгаар</h2>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-zinc-600">
            {BRAND.returnPolicy}
          </p>
          <p className="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900">
            {BRAND.ageNotice}
          </p>
        </section>
      </div>

      <section className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6">
        <h2 className="text-base font-extrabold text-zinc-950">Холбоо барих</h2>
        <div className="mt-4 grid gap-4 text-xs text-zinc-700 sm:grid-cols-2">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-violet-700" />
            <span>{BRAND.address}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Phone className="h-4 w-4 shrink-0 text-violet-700" />
            <a href={`tel:${BRAND.phoneRaw}`} className="font-bold hover:text-violet-700">
              {BRAND.phone}
            </a>
          </div>
          <div className="flex items-center gap-2.5">
            <Mail className="h-4 w-4 shrink-0 text-violet-700" />
            <a href={`mailto:${BRAND.email}`} className="hover:text-violet-700">
              {BRAND.email}
            </a>
          </div>
          <div className="flex items-center gap-2.5">
            <Clock className="h-4 w-4 shrink-0 text-violet-700" />
            <span>{BRAND.workingHours}</span>
          </div>
        </div>
      </section>
    </main>
  );
}
