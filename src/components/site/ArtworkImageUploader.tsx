'use client';

import React, { useId, useRef, useState } from 'react';
import { ImagePlus, Loader2, X } from 'lucide-react';

// بارگذاری عکس اثر: هر عکس به /api/uploads فرستاده می‌شود و نشانی‌ها در فیلد مخفی images ذخیره می‌شوند
export default function ArtworkImageUploader({ initial = [] }: { initial?: string[] }) {
  const inputId = useId();
  const fileRef = useRef<HTMLInputElement>(null);
  const [images, setImages] = useState<string[]>(initial);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const upload = async (file: File) => {
    setError(null);
    setUploading(true);
    try {
      const body = new FormData();
      body.append('file', file);
      const res = await fetch('/api/uploads', { method: 'POST', body });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.url) {
        setImages((prev) => (prev.length >= 6 ? prev : [...prev, data.url]));
      } else {
        setError(data.error || 'بارگذاری عکس انجام نشد.');
      }
    } catch {
      setError('خطای اتصال هنگام بارگذاری عکس.');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <input type="hidden" name="images" value={JSON.stringify(images)} />
      <div className="flex flex-wrap gap-3">
        {images.map((url, i) => (
          <div key={url} className="relative w-24 h-24 rounded-xl overflow-hidden border border-gold-300/50 bg-gold-50">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={url} alt={`عکس ${i + 1}`} className="w-full h-full object-cover" />
            <button
              type="button"
              onClick={() => setImages((prev) => prev.filter((u) => u !== url))}
              aria-label="حذف عکس"
              className="absolute top-1 left-1 w-6 h-6 rounded-full bg-white/90 text-burgundy-700 flex items-center justify-center shadow cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
        {images.length < 6 && (
          <label
            htmlFor={inputId}
            className="w-24 h-24 rounded-xl border-2 border-dashed border-gold-400/60 bg-gold-50/60 flex flex-col items-center justify-center gap-1 text-[10px] font-bold text-gold-700 cursor-pointer hover:bg-gold-50"
          >
            {uploading ? <Loader2 className="w-5 h-5 animate-spin" /> : <ImagePlus className="w-5 h-5" />}
            افزودن عکس
            <input
              ref={fileRef}
              id={inputId}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              disabled={uploading}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void upload(file);
              }}
            />
          </label>
        )}
      </div>
      <p className="text-[10px] text-stone-400">JPG، PNG یا WEBP، هر عکس تا ۵ مگابایت، حداکثر ۶ عکس.</p>
      {error && <p className="text-[11px] text-error">{error}</p>}
    </div>
  );
}
