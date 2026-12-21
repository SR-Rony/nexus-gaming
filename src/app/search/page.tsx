import type { Metadata } from 'next';
import { SearchBox } from '@/components/search/SearchBox';

export const metadata: Metadata = {
  title: 'Search',
  robots: { index: false },
};

export default function SearchPage({ searchParams }: { searchParams: { q?: string } }) {
  return (
    <div className="container-page min-h-[70vh] pb-24 pt-32">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-8 text-center font-display text-3xl font-bold tracking-tight">
          Search NEXUS
        </h1>
        <SearchBox initialQuery={searchParams.q} />
      </div>
    </div>
  );
}
