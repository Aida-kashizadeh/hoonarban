import { Brush, Camera, Feather, Layers, Monitor, Scissors, type LucideIcon } from 'lucide-react';

export interface CategoryInfo {
  id: string;
  label: string;
  desc: string;
  icon: LucideIcon;
  tint: string;
}

export const CATEGORIES: CategoryInfo[] = [
  { id: 'PAINTING', label: 'نقاشی', desc: 'رنگ روغن، آبرنگ و اکریلیک', icon: Brush, tint: 'bg-rose-50 text-rose-800' },
  { id: 'CALLIGRAPHY', label: 'خوشنویسی', desc: 'نستعلیق، ثلث و نقاشیخط', icon: Feather, tint: 'bg-amber-50 text-amber-800' },
  { id: 'PHOTOGRAPHY', label: 'عکاسی', desc: 'پرتره، منظره و مستند', icon: Camera, tint: 'bg-stone-100 text-stone-700' },
  { id: 'SCULPTURE', label: 'مجسمه‌سازی', desc: 'سفال، برنز و چوب', icon: Scissors, tint: 'bg-emerald-50 text-emerald-800' },
  { id: 'PRINT', label: 'نسخه چاپی', desc: 'چاپ لینو، اچینگ و سیلك‌اسکرین', icon: Layers, tint: 'bg-sky-50 text-sky-800' },
  { id: 'DIGITAL', label: 'هنر دیجیتال', desc: 'تصویرسازی و هنر مولد', icon: Monitor, tint: 'bg-violet-50 text-violet-800' },
];

export function getCategory(id: string) {
  return CATEGORIES.find((c) => c.id === id) ?? { id, label: 'اثر هنری', desc: '', icon: Brush, tint: 'bg-stone-100 text-stone-600' };
}
