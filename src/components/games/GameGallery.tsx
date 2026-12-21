'use client';

import { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export function GameGallery({ images }: { images: { id: string; url: string; alt: string }[] }) {
  const [active, setActive] = useState(0);
  if (images.length === 0) return null;

  return (
    <div>
      <div className="relative mb-3 aspect-video overflow-hidden rounded-xl border border-border">
        <Image
          key={images[active].id}
          src={images[active].url}
          alt={images[active].alt}
          fill
          sizes="(max-width: 768px) 100vw, 70vw"
          className="animate-fade-up object-cover"
        />
      </div>
      <div className="grid grid-cols-4 gap-3">
        {images.map((img, i) => (
          <button
            key={img.id}
            onClick={() => setActive(i)}
            className={cn(
              'relative aspect-video overflow-hidden rounded-lg border transition',
              i === active ? 'border-primary shadow-glow-sm' : 'border-border opacity-70 hover:opacity-100'
            )}
          >
            <Image src={img.url} alt={img.alt} fill sizes="150px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
