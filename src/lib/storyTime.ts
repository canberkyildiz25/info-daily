/* Saatli haberlerin saati her zaman UTC ve her zaman böyle yazılıyor.
   Okurun yerel saatine çevirmek sunucudaki ve tarayıcıdaki metni farklı
   kılardı; ayrıca haberin kaynakları da farklı saat dilimlerinde. */
export function formatStoryTime(iso: string): string {
  const time = new Date(iso).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' });
  return `${time} UTC`;
}

export function formatStoryDay(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
}
