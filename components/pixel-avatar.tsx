'use client';

import { useState } from 'react';
import Image from 'next/image';

export function PixelAvatar({ priority = false }: { priority?: boolean }) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      role="img"
      aria-label="Suyitno pixel-art avatar"
      className="relative w-32 h-32 shrink-0 rounded-full overflow-hidden border-2 border-spidey-red ring-2 ring-arcade-frame ring-offset-2 ring-offset-dark-surface-container bg-dark-surface-container-low flex items-center justify-center"
    >
      {!hasError ? (
        <Image
          src="/images/suyitno_pixel_avatar.jpg"
          alt="Suyitno pixel-art portrait"
          width={128}
          height={128}
          priority={priority}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-horizon to-dark-surface-container-lowest flex items-center justify-center">
          <span className="font-display font-bold text-headline-lg text-dark-primary">
            S
          </span>
        </div>
      )}
    </div>
  );
}
