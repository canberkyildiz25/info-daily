/* design.md § News stories
 *
 * Anasayfanın yalnızca yazıdan oluşan tek bandı: çizgili bir liste. Solda
 * manşet, ortada özet, sağ kenarda bölüm ve saat. Fotoğraf yok; kart
 * bantlarından ayıran da bu. Dar ekranda etiket manşetin üstüne çıkar ve
 * özet gizlenir: beş haber bir ekranda taranabilsin.
 */
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import SectionHead from '@/components/SectionHead';
import BreakingLabel from '@/components/BreakingLabel';
import { CATEGORIES } from '@/lib/categories';
import { formatStoryDay, formatStoryTime } from '@/lib/storyTime';
import { keepHyphenated } from '@/lib/typeset';
import type { Post } from '@/lib/posts';

export default function NewsBand({ posts }: { posts: Post[] }) {
  return (
    <section aria-labelledby="news" className="pt-16 sm:pt-24">
      <Reveal>
        <SectionHead id="news" title="News" meta="Times in UTC" />
      </Reveal>
      <ol className="-mt-4">
        {posts.map((post, i) => {
          const at = post.publishedAt ?? post.date;
          const section = CATEGORIES.find(c => c.slug === post.category)?.label;
          return (
            <li key={post.slug} className="border-b border-[var(--border)] first:border-t">
              <Reveal delay={i * 60}>
                <Link
                  href={`/${post.category}/${post.slug}`}
                  className="group grid gap-x-10 gap-y-2 py-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)_10rem] lg:items-baseline"
                >
                  <h3 className="card-title type-display type-display-m order-2 lg:order-1 max-w-[30ch] text-[var(--text-base)]">
                    {keepHyphenated(post.title)}
                  </h3>
                  <p className="hidden sm:block order-3 lg:order-2 max-w-[60ch] text-[0.9375rem] leading-relaxed text-[var(--text-muted)]">
                    {post.excerpt}
                  </p>
                  <p className="type-label order-1 lg:order-3 lg:text-right text-[var(--text-muted)] tabular-nums">
                    {post.breakingUntil && <BreakingLabel until={post.breakingUntil} />}
                    <span className="text-[var(--text-base)]">{section}</span>
                    <span aria-hidden className="lg:hidden"> · </span>
                    <time dateTime={at} className="lg:mt-1 lg:block">
                      {formatStoryDay(at)}, {formatStoryTime(at).replace(' UTC', '')}
                    </time>
                  </p>
                </Link>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
