# Oxbar Mongolia (`oxbar.mn`)

Modern Next.js 15 e-commerce storefront for **Oxbar Mongolia** (`oxbar.mn`) — official OXBAR Magic Maze 2 (30K), G8000 (8K), Mini 2200, and PRO SET bundles in Mongolia, integrated with **erxes 3.0**, **QPay**, **eBarimt**, and **PickPack** delivery.

## Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run lint
npm run typecheck
npm run build
npm run test:order
```

## Environment Variables

Copy `.env.example` to `.env.local` and configure your erxes 3.0 credentials:

- `NEXT_PUBLIC_ERXES_API_URL`
- `NEXT_PUBLIC_ERXES_POS_TOKEN`
- `NEXT_PUBLIC_ERXES_QPAY_PAYMENT_ID`
- `NEXT_PUBLIC_ERXES_EBARIMT_ENABLED`
