/* Eylül 2026'da site teknolojiye indirildi: on bir kategorinin dokuzu —
   sağlık, finans, seyahat, yemek, ilişkiler, eğlence, iş, bilim, yaşam —
   üretici yazılarla doluydu ve Google 90 gün boyunca hiçbirine tek gösterim
   vermedi. Kasım 2026'da üç kategori geri açıldı, ama başka bir kuralla:
   her yazı elle ve kaynaklı yazılıyor, "ne oldu, seni nasıl etkiliyor"
   biçiminde. Bilim, yayın platformları ve tüketici; üçü de birincil
   kaynağı bol (NASA/ESA, şirket duyuruları, CPSC/FTC) alanlar.

   Emoji ikon alanı daha önce kaldırılmıştı: emoji bir ikon seti değil — her
   platformda başka çizilir, optik ağırlıkları tutmaz, currentColor almaz.
   Kategori ikonları components/CategoryIcon.tsx içinde SVG olarak duruyor. */
export const CATEGORIES = [
  { slug: 'technology', label: 'Technology', description: 'Devices, software, security, and how to get more out of both' },
  { slug: 'gaming', label: 'Gaming', description: 'Hardware guides, setups, and games worth your time' },
  { slug: 'science', label: 'Science', description: 'Space missions, sky events and research, each traced to its source' },
  { slug: 'streaming', label: 'Streaming', description: 'What changes on the services you pay for, and what it costs you' },
  { slug: 'consumer', label: 'Consumer', description: 'Recalls, returns, prices and the rules that protect buyers' },
];
