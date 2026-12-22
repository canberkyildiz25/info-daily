/* Eylül 2026'da site teknolojiye indirildi: on bir kategorinin dokuzu —
   sağlık, finans, seyahat, yemek, ilişkiler, eğlence, iş, bilim, yaşam —
   üretici yazılarla doluydu ve Google 90 gün boyunca hiçbirine tek gösterim
   vermedi. Kasım 2026'da üç kategori geri açıldı, ama başka bir kuralla:
   her yazı elle ve kaynaklı yazılıyor, "ne oldu, seni nasıl etkiliyor"
   biçiminde. Bilim, yayın platformları ve tüketici; üçü de birincil
   kaynağı bol (NASA/ESA, şirket duyuruları, CPSC/FTC) alanlar.
   Aralık 2026'da aynı kuralla iki haber bölümü eklendi: World ve Business.
   Buradaki sıra başlıktaki ve anasayfadaki sıradır.

   Emoji ikon alanı daha önce kaldırılmıştı: emoji bir ikon seti değil — her
   platformda başka çizilir, optik ağırlıkları tutmaz, currentColor almaz.
   Kategori ikonları components/CategoryIcon.tsx içinde SVG olarak duruyor. */
export const CATEGORIES = [
  { slug: 'technology', label: 'Technology', description: 'Devices, software, security, and how to get more out of both' },
  { slug: 'gaming', label: 'Gaming', description: 'Hardware guides, setups, and games worth your time' },
  { slug: 'world', label: 'World', description: 'What governments, courts and international bodies decided, and what changes because of it' },
  { slug: 'business', label: 'Business', description: 'Interest rates, regulators and the companies behind the services you use' },
  { slug: 'science', label: 'Science', description: 'Space missions, sky events and research, each traced to its source' },
  { slug: 'streaming', label: 'Streaming', description: 'What changes on the services you pay for, and what it costs you' },
  { slug: 'consumer', label: 'Consumer', description: 'Recalls, returns, prices and the rules that protect buyers' },
];

/* Bu bölümlerin yazıları haber; teknoloji ve oyun yazılarının çoğu rehber.
   Saatli (publishedAt) yazılar hangi bölümde olursa olsun haber sayılır. */
export const NEWS_SECTIONS = ['world', 'business', 'science', 'streaming', 'consumer'];
