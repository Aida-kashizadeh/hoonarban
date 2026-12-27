import { prisma } from '@/lib/prisma';

// تنظیمات مالی هنربان که از پنل مدیریت (/admin/settings) تغییر می‌کنند
export interface MarketplaceSettings {
  // هزینه انتشار هر آگهی اثر هنری (تومان)
  listingFee: number;
  // هزینه نمایش ویژه اثر در صفحات اول (تومان)
  featuredFee: number;
}

export const DEFAULT_SETTINGS: MarketplaceSettings = {
  listingFee: 50000,
  featuredFee: 100000,
};

const KEYS = {
  listingFee: 'listingFee',
  featuredFee: 'featuredFee',
} as const;

export async function getSettings(): Promise<MarketplaceSettings> {
  const rows = await prisma.setting.findMany({ where: { key: { in: Object.values(KEYS) } } });
  const map = new Map(rows.map((r) => [r.key, r.value]));
  const num = (key: string, fallback: number) => {
    const value = Number(map.get(key));
    return Number.isFinite(value) && value >= 0 ? Math.round(value) : fallback;
  };
  return {
    listingFee: num(KEYS.listingFee, DEFAULT_SETTINGS.listingFee),
    featuredFee: num(KEYS.featuredFee, DEFAULT_SETTINGS.featuredFee),
  };
}

export async function saveSettings(values: MarketplaceSettings) {
  const entries: Array<[string, number]> = [
    [KEYS.listingFee, Math.max(0, Math.round(values.listingFee))],
    [KEYS.featuredFee, Math.max(0, Math.round(values.featuredFee))],
  ];
  for (const [key, value] of entries) {
    await prisma.setting.upsert({
      where: { key },
      update: { value: String(value) },
      create: { key, value: String(value) },
    });
  }
}
