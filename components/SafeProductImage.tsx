'use client';

import { useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { Dumbbell } from 'lucide-react';

interface SafeProductImageProps {
  src: string | StaticImageData;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  title?: string;
}

export default function SafeProductImage({
  src,
  alt,
  className = 'object-cover',
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  title,
}: SafeProductImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#201f1f] via-[#1c1b1b] to-[#0e0e0e] flex flex-col items-center justify-center p-4 text-center border border-[#2a2a2a]">
        <div className="w-10 h-10 rounded bg-[#ff5628]/15 flex items-center justify-center text-[#ff5628] mb-2">
          <Dumbbell className="w-5 h-5" />
        </div>
        <span className="font-display text-xs uppercase tracking-wider text-[#c8c6c5]">
          {title || 'Forge Nation Gear'}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setHasError(true)}
    />
  );
}