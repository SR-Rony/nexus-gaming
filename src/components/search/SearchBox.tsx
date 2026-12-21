'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search, Loader2 } from 'lucide-react';

type Results = {
  games: { id: string; title: string; slug: string; coverImage: string }[];
  news: { id: string; title: string; slug: string; coverImage: string }[];
  videos: { id: string; title: string; slug: string; poster: string }[];
};

export function SearchBox({ initialQuery = '' }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<Results | null>(null);
  const [loading, setLoading] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults(null);
      return;
    }
    setLoading(true);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        setResults(data);
      } finally {
        setLoading(false);
      }
    }, 300);
    return () => clearTimeout(debounceRef.current);
  }, [query]);

  const hasQuery = query.trim().length >= 2;
  const isEmpty =
    hasQuery &&
    !loading &&
    results &&
    results.games.length === 0 &&
    results.news.length === 0 &&
    results.videos.length === 0;

  return (
    <div>
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search games, news, videos…"
          className="w-full rounded-full border border-border bg-surface py-4 pl-12 pr-5 text-base outline-none transition focus:border-primary/60"
        />
        {loading && (
          <Loader2 className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 animate-spin text-muted" />
        )}
      </div>

      {isEmpty && (
        <p className="mt-8 text-center text-muted">No results for &ldquo;{query}&rdquo;.</p>
      )}

      {results && (results.games.length > 0 || results.news.length > 0 || results.videos.length > 0) && (
        <div className="mt-10 space-y-10">
          {results.games.length > 0 && (
            <ResultSection title="Games">
              {results.games.map((g) => (
                <ResultRow key={g.id} href={`/games/${g.slug}`} image={g.coverImage} title={g.title} />
              ))}
            </ResultSection>
          )}
          {results.news.length > 0 && (
            <ResultSection title="News">
              {results.news.map((n) => (
                <ResultRow key={n.id} href={`/news/${n.slug}`} image={n.coverImage} title={n.title} />
              ))}
            </ResultSection>
          )}
          {results.videos.length > 0 && (
            <ResultSection title="Videos">
              {results.videos.map((v) => (
                <ResultRow key={v.id} href={`/videos/${v.slug}`} image={v.poster} title={v.title} />
              ))}
            </ResultSection>
          )}
        </div>
      )}
    </div>
  );
}

function ResultSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">{title}</h2>
      <div className="divide-y divide-border rounded-xl border border-border">{children}</div>
    </div>
  );
}

function ResultRow({ href, image, title }: { href: string; image: string; title: string }) {
  return (
    <Link href={href} className="flex items-center gap-4 p-3 transition hover:bg-surface">
      <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-md">
        <Image src={image} alt={title} fill sizes="80px" className="object-cover" />
      </div>
      <span className="text-sm font-medium">{title}</span>
    </Link>
  );
}
