export type CategoryId =
  | 'all'
  | 'magic-maze-2'
  | 'g8000'
  | 'bundles'
  | 'mini2200';

export interface Category {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  puffsLabel?: string;
  imageUrl?: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  series: 'MAGIC MAZE 2' | 'G8000' | 'PRO SET';
  flavor: string;
  puffs: string;
  categoryId: Exclude<CategoryId, 'all'>;
  priceMnt: number;
  originalPriceMnt?: number;
  stock: number;
  badge: string;
  shortDescription: string;
  specs: string[];
  imageUrl: string;
  galleryUrls: string[];
}

export const CATEGORIES: Category[] = [
  {
    id: 'all',
    name: 'Бүх бүтээгдэхүүн',
    shortName: 'Бүгд',
    description: 'Oxbar Mongolia-ийн бүх бэлэн загварууд',
  },
  {
    id: 'magic-maze-2',
    name: 'MAGIC MAZE 2 - 30K соролттой',
    shortName: 'Magic Maze 2 (30K)',
    description: 'Бүх мэдээлэл нэг дор харагдах дэлгэцтэй, соролтын хүч тохируулагчтай 30,000 соролттой загвар',
    puffsLabel: '30,000 соролт',
    imageUrl: 'https://cdn.zochil.shop/7462a511-e6ae-4c05-ba10-0e9231aceeb0_t500.jpg',
  },
  {
    id: 'g8000',
    name: 'G8000 - 8000 соролттой',
    shortName: 'G8000 (8K)',
    description: 'Хүзүүний зүүлттэй, авсаархан, тогтвортой амттай 8,000 соролттой загвар',
    puffsLabel: '8,000 соролт',
    imageUrl: 'https://cdn.zochil.shop/5766df4b-4f6d-48ba-9f3d-2d22529317a7.jpg',
  },
  {
    id: 'bundles',
    name: 'Багцалсан сонголтууд',
    shortName: 'Багц (PRO SET)',
    description: 'Хослолоор авч хэмнэлт эдлэх PRO SET багц сонголтууд',
    puffsLabel: 'Хэмнэлттэй багц',
    imageUrl: 'https://cdn.zochil.shop/12a4e4f1-acdb-426b-af76-7b79c08c422b.jpg',
  },
  {
    id: 'mini2200',
    name: 'MINI2200 - 2200 соролттой',
    shortName: 'Mini 2200 (2.2K)',
    description: 'Хөнгөн, авсаархан 2,200 соролттой цуврал (шинэ нөөц удахгүй)',
    puffsLabel: '2,200 соролт',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'oxbar-590623',
    sku: 'MAZEGRAPE',
    name: 'MAGIC MAZE 2 - WHITE GRAPE',
    brand: 'OXBAR',
    series: 'MAGIC MAZE 2',
    flavor: 'White Grape',
    puffs: '30,000 соролт',
    categoryId: 'magic-maze-2',
    priceMnt: 39000,
    stock: 907,
    badge: '30K · Шинэ загвар',
    shortDescription:
      'Энэхүү загварын бүтээгдэхүүн бүх зүйл нэг дор харагдах дэлгэцтэй ба соролтын хүч болон шаталтын хэмжээг хүссэнээрээ тохируулах боломжтой.',
    specs: [
      '30,000 хүртэлх соролт (Normal / Boost горим)',
      'Бүх үзүүлэлт нэг дор харагдах ухаалаг Mega Display',
      'Соролтын хүч болон агаарын урсгал тохируулагч',
      'Амт: White Grape (Цагаан усан үзэм)',
      'USB-C хурдан цэнэглэлт · 18+ бүтээгдэхүүн',
    ],
    imageUrl: 'https://cdn.zochil.shop/5b59ee59-fc32-41a2-add1-2ace90d2f61f.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/5b59ee59-fc32-41a2-add1-2ace90d2f61f.jpg',
      'https://cdn.zochil.shop/0305364b-33df-434a-a4f2-d23a826faa37.png',
      'https://cdn.zochil.shop/c42674ea-82a7-46e0-8b12-db5227073339.png',
    ],
  },
  {
    id: 'oxbar-590622',
    sku: 'MAZEAPPLE',
    name: 'MAGIC MAZE 2 - SOUR APPLE',
    brand: 'OXBAR',
    series: 'MAGIC MAZE 2',
    flavor: 'Sour Apple',
    puffs: '30,000 соролт',
    categoryId: 'magic-maze-2',
    priceMnt: 39000,
    stock: 806,
    badge: '30K · Шинэ загвар',
    shortDescription:
      'Энэхүү загварын бүтээгдэхүүн бүх зүйл нэг дор харагдах дэлгэцтэй ба соролтын хүч, шаталтын хэмжээг хүссэнээрээ тохируулах боломжтой.',
    specs: [
      '30,000 хүртэлх соролт (Normal / Boost горим)',
      'Бүх үзүүлэлт нэг дор харагдах ухаалаг Mega Display',
      'Соролтын хүч болон агаарын урсгал тохируулагч',
      'Амт: Sour Apple (Исгэлэн ногоон алим)',
      'USB-C хурдан цэнэглэлт · 18+ бүтээгдэхүүн',
    ],
    imageUrl: 'https://cdn.zochil.shop/42ee2128-eb03-4c20-899b-d8d7087e6e4b.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/42ee2128-eb03-4c20-899b-d8d7087e6e4b.jpg',
      'https://cdn.zochil.shop/c4091197-db91-4986-bf0a-70ac97f42985.png',
      'https://cdn.zochil.shop/11fc35a9-a43d-41d2-b78f-7cbfcfefadbc.png',
    ],
  },
  {
    id: 'oxbar-490481',
    sku: '#proset',
    name: 'PRO SET',
    brand: 'OXBAR',
    series: 'PRO SET',
    flavor: 'Сонголтоор (захиалгын тайлбарт бичнэ)',
    puffs: 'Хосолсон багц',
    categoryId: 'bundles',
    priceMnt: 58000,
    originalPriceMnt: 64000,
    stock: 791,
    badge: 'Багц хямдрал',
    shortDescription:
      'OXBAR PRO SET хосолсон багц. Захиалгын нэмэлт тайлбар дээр сонгосон амтаа бичнэ үү.',
    specs: [
      'Багцаар авч 6,000₮ хэмнэнэ (64,000₮ → 58,000₮)',
      'Нэмэлт тайлбар дээр хүссэн амтаа бичиж сонгоно',
      'Албан ёсны битүүмжилсэн савлагаатай',
      'PickPack шуурхай хүргэлтэнд хамрагдана',
    ],
    imageUrl: 'https://cdn.zochil.shop/12a4e4f1-acdb-426b-af76-7b79c08c422b.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/12a4e4f1-acdb-426b-af76-7b79c08c422b.jpg',
      'https://cdn.zochil.shop/ca645591-3f4e-4d5e-a15c-23b2fe38a716.jpg',
      'https://cdn.zochil.shop/11841b10-e646-48f7-8b10-93b2d0d0b24c.jpg',
      'https://cdn.zochil.shop/da7f0c09-5d5f-44fd-b1c2-21995ff4cb84.jpg',
      'https://cdn.zochil.shop/e4654dbd-d42b-4db4-8c63-c83c2d9c8af6.jpg',
    ],
  },
  {
    id: 'oxbar-490239',
    sku: '#GCOLA',
    name: 'G8000 COLA - Хүзүүний зүүлттэй',
    brand: 'OXBAR',
    series: 'G8000',
    flavor: 'Cola',
    puffs: '8,000 соролт',
    categoryId: 'g8000',
    priceMnt: 30000,
    originalPriceMnt: 32000,
    stock: 942,
    badge: 'G8000 · Зүүлттэй',
    shortDescription:
      'OXBAR G8000 — 8,000 соролттой, хүзүүний зүүлттэй авсаархан загвар. Сэрүүн кола амт.',
    specs: [
      '8,000 хүртэлх соролт · Mesh Coil технологи',
      'Хүзүүний зүүлт (Lanyard) дагалдана',
      'Амт: Cola (Сэрүүн кола)',
      'USB-C цэнэглэлт · 18+ бүтээгдэхүүн',
    ],
    imageUrl: 'https://cdn.zochil.shop/5766df4b-4f6d-48ba-9f3d-2d22529317a7.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/5766df4b-4f6d-48ba-9f3d-2d22529317a7.jpg',
      'https://cdn.zochil.shop/21c98dc9-7683-4a14-8f4e-361acea7a206.jpg',
      'https://cdn.zochil.shop/1fed3d6d-d6db-4d61-ba49-8589b6b01e40.jpg',
      'https://cdn.zochil.shop/827af1f5-cc05-4933-b7fe-22148fe2f232.jpg',
      'https://cdn.zochil.shop/2141e9f6-72ef-46ad-b322-901a9ac53c26.jpg',
    ],
  },
  {
    id: 'oxbar-490237',
    sku: '#GGRAPPE',
    name: 'G8000 GRAPE ICE - Хүзүүний зүүлттэй',
    brand: 'OXBAR',
    series: 'G8000',
    flavor: 'Grape Ice',
    puffs: '8,000 соролт',
    categoryId: 'g8000',
    priceMnt: 30000,
    originalPriceMnt: 32000,
    stock: 936,
    badge: 'G8000 · Зүүлттэй',
    shortDescription:
      'OXBAR G8000 — 8,000 соролттой, хүзүүний зүүлттэй авсаархан загвар. Хүйтэн усан үзмийн амт.',
    specs: [
      '8,000 хүртэлх соролт · Mesh Coil технологи',
      'Хүзүүний зүүлт (Lanyard) дагалдана',
      'Амт: Grape Ice (Хүйтэн усан үзэм)',
      'USB-C цэнэглэлт · 18+ бүтээгдэхүүн',
    ],
    imageUrl: 'https://cdn.zochil.shop/619ddb7d-cdce-4e56-b316-6151529878f1.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/619ddb7d-cdce-4e56-b316-6151529878f1.jpg',
      'https://cdn.zochil.shop/bb8570d6-ecd8-4408-828a-abff94cf5922.jpg',
      'https://cdn.zochil.shop/d993d590-d30b-41d5-85ba-03f68eb131bb.jpg',
      'https://cdn.zochil.shop/d298f9dd-751f-452f-8f7c-e0a9ba241335.jpg',
      'https://cdn.zochil.shop/4d1d2c9f-d494-451d-9b4d-66995ff8394b.jpg',
    ],
  },
  {
    id: 'oxbar-490236',
    sku: '#GMINT',
    name: 'G8000 MINT - Хүзүүний зүүлттэй',
    brand: 'OXBAR',
    series: 'G8000',
    flavor: 'Mint',
    puffs: '8,000 соролт',
    categoryId: 'g8000',
    priceMnt: 30000,
    originalPriceMnt: 32000,
    stock: 922,
    badge: 'G8000 · Зүүлттэй',
    shortDescription:
      'OXBAR G8000 MINT — 8,000 соролттой, хүзүүний зүүлттэй авсаархан загвар. Цэвэр гааны сэрүүн амт.',
    specs: [
      '8,000 хүртэлх соролт · Mesh Coil технологи',
      'Хүзүүний зүүлт (Lanyard) дагалдана',
      'Амт: Mint (Цэвэр гаа)',
      'USB-C цэнэглэлт · 18+ бүтээгдэхүүн',
    ],
    imageUrl: 'https://cdn.zochil.shop/90347ad2-851b-472f-bb86-a79ce4c89463.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/90347ad2-851b-472f-bb86-a79ce4c89463.jpg',
      'https://cdn.zochil.shop/c88dbf82-bc9e-4746-b4ab-43cb87b7f038.jpg',
      'https://cdn.zochil.shop/9dc515cb-2bbc-4107-af2e-87b7df079128.jpg',
      'https://cdn.zochil.shop/c5bdf1f0-e367-48ee-944b-77bbbb10ca1b.jpg',
      'https://cdn.zochil.shop/ad05d036-69b4-45ec-b958-b53dfab3ddf7.jpg',
    ],
  },
];

export function getDiscountPercent(product: Product): number | null {
  if (!product.originalPriceMnt || product.originalPriceMnt <= product.priceMnt) {
    return null;
  }
  return Math.round(
    ((product.originalPriceMnt - product.priceMnt) / product.originalPriceMnt) * 100,
  );
}
