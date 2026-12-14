export type DeliveryZoneId = 'ub-zone-a' | 'ub-zone-b' | 'countryside' | 'pickup';

export interface DeliveryZone {
  id: DeliveryZoneId;
  name: string;
  eta: string;
  feeMnt: number;
  description: string;
}

export const PICKPACK_ZONE_A_FEE_MNT = 6000;

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'ub-zone-a',
    name: 'Улаанбаатар — А бүс (PickPack)',
    eta: '24–48 цагийн дотор',
    feeMnt: PICKPACK_ZONE_A_FEE_MNT,
    description:
      '12:00 цагаас өмнөх захиалга тухайн өдрийн 14:00-д, 12:00-оос хойших захиалга дараа өдрийн 13:00-д PickPack-аар гарна.',
  },
  {
    id: 'ub-zone-b',
    name: 'Улаанбаатар — Б бүс (Алслагдсан)',
    eta: '24–48 цагийн дотор',
    feeMnt: 8000,
    description:
      'Яармаг, Нисэх, Зайсан, Толгойт, Шархад зэрэг алслагдсан бүсэд PickPack-аар хүргэнэ.',
  },
  {
    id: 'countryside',
    name: 'Орон нутаг (21 аймаг)',
    eta: '24–72 цагийн дотор',
    feeMnt: 10000,
    description: 'Орон нутгийн унаа болон баталгаат шуудангаар илгээнэ.',
  },
  {
    id: 'pickup',
    name: 'Өөрөө очиж авах',
    eta: 'Баталгаажсанаас 1 цагийн дотор',
    feeMnt: 0,
    description: 'Захиалга баталгаажсаны дараа 8585-7505 утсаар холбогдон авна.',
  },
];

export type OrderStatusId =
  | 'created'
  | 'paid'
  | 'packing'
  | 'out_for_delivery'
  | 'delivered';

export interface OrderStatusStep {
  id: OrderStatusId;
  label: string;
  description: string;
}

export const ORDER_STATUS_STEPS: OrderStatusStep[] = [
  {
    id: 'created',
    label: 'Бүртгэгдсэн',
    description: 'Захиалга Oxbar Mongolia системд амжилттай үүслээ',
  },
  {
    id: 'paid',
    label: 'Төлбөр төлөгдсөн',
    description: 'QPay төлбөр болон eBarimt баталгаажлаа',
  },
  {
    id: 'packing',
    label: 'Бэлтгэж байна',
    description: 'Агуулахаас шалгаж PickPack хүргэлтэнд бэлтгэж байна',
  },
  {
    id: 'out_for_delivery',
    label: 'Хүргэлтэнд гарсан',
    description: 'PickPack хүргэлтийн ажилтан хаягаар хүргэж байна',
  },
  {
    id: 'delivered',
    label: 'Хүлээлгэн өгсөн',
    description: 'Захиалга амжилттай хүргэгдлээ',
  },
];

export function calculateDeliveryFee(zoneId: DeliveryZoneId): number {
  const zone = DELIVERY_ZONES.find((z) => z.id === zoneId);
  if (!zone) return PICKPACK_ZONE_A_FEE_MNT;
  return zone.feeMnt;
}
