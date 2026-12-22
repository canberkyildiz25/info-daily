'use client';
/* "Breaking" yalnızca frontmatter'daki breakingUntil anına kadar görünür.
   Sayfalar statik üretildiği için süre sunucuda değil, okurun tarayıcısında
   kontrol ediliyor: sunucu çıktısında etiket yok, süresi dolmamışsa
   açılışta ekleniyor. Betik çalışmazsa etiket hiç çıkmaz; yanlış yönde
   hata yapmaz. */
import { useSyncExternalStore } from 'react';

const never = () => () => {};

export default function BreakingLabel({ until }: { until: string }) {
  const live = useSyncExternalStore(never, () => Date.now() < Date.parse(until), () => false);
  if (!live) return null;
  return (
    <>
      <span className="text-[var(--accent)]">Breaking</span>
      <span aria-hidden> · </span>
    </>
  );
}
