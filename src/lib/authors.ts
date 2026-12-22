export interface Author {
  name: string;
  slug: string;
  /* Yapılandırılmış veride Organization mı Person mı olarak işaretleneceği. */
  kind: 'organization' | 'person';
  title: string;
  bio: string;
  longBio: string;
  specialty: string;
  avatarColor: string;
  avatar: string;
  expertise: string[];
  joinedYear: number;
}

export const EDITORIAL_TEAM: Author = {
  name: 'InfoDaily Editorial Team',
  slug: 'infodaily-editorial-team',
  kind: 'organization',
  title: 'Editorial Desk',
  bio: 'InfoDaily’s editorial desk writes practical guides to the phones, computers, consoles and software people already own — how to set them up, keep them secure, and make them last.',
  longBio: 'InfoDaily is published by an editorial desk, not by anonymous or unverifiable individual profiles. We aim to make complex subjects easier to understand, link to useful primary sources where they inform a claim, and update a guide when its underlying information changes. When we have not handled a device ourselves, the guide says so and attributes every measurement to whoever made it. Our guides are general information, not professional or repair-shop advice.',
  specialty: 'Editorial standards & practical guides',
  avatarColor: 'bg-accent-700',
  avatar: '/logo.svg',
  expertise: ['Source-led explainers', 'Practical guides', 'Editorial standards'],
  joinedYear: 2025,
};

/* Yazılar masanın imzasıyla çıkıyor; bu kişi onların yayına girip
   girmeyeceğine karar veriyor. O yüzden imzada "Edited by" olarak görünür
   ve her yazının editörüdür. Kendi başından geçeni anlattığı yazılar ise
   onun imzasıyla çıkar. Biyografide yalnızca onun
   onayladığı bilgi var: yazılım eğitimi. İşveren ve fotoğraf yok. */
export const EDITOR: Author = {
  name: 'Canberk Yıldız',
  slug: 'canberk-yildiz',
  kind: 'person',
  title: 'Editor and publisher',
  bio: 'Canberk Yıldız is a full-stack web developer who built InfoDaily and runs it. He decides which articles are published, and when one is corrected, rewritten or retired.',
  longBio: 'Canberk Yıldız is a full-stack web developer, trained at GoIT in 2026, who built InfoDaily and runs it. Articles appear under the InfoDaily Editorial Team byline, except those about his own experience, which carry his name. As editor, he decides which of them are published, and when one is corrected, rewritten or retired because its information stopped being true. Unless an article says otherwise, he has not tested the products it covers.',
  specialty: 'Editing and publishing',
  avatarColor: 'bg-accent-900',
  avatar: '',
  expertise: ['Deciding what is published', 'Corrections and updates', 'Building and running the site'],
  joinedYear: 2025,
};

export const AUTHORS: Author[] = [EDITORIAL_TEAM, EDITOR];

/* İmza ya editöründür ya masanın; başka bir ad yazılmışsa masaya döner. */
export function normalizeAuthorName(name?: string): string {
  return name === EDITOR.name ? EDITOR.name : EDITORIAL_TEAM.name;
}

export function getAuthorByName(name: string): Author | undefined {
  return AUTHORS.find(a => a.name === name);
}

export function getAuthorBySlug(slug: string): Author | undefined {
  return AUTHORS.find(a => a.slug === slug);
}

export function authorNameToSlug(name: string): string {
  const known = getAuthorByName(name);
  if (known) return known.slug;
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}
