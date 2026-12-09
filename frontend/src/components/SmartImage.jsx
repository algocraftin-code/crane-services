import React, { useEffect, useState } from 'react';
import { DEFAULT_MEDIA_CONFIG } from '../config/imageConfig';

export default function SmartImage({
  src,
  alt,
  className = '',
  fallback = DEFAULT_MEDIA_CONFIG.fallbackCraneImage,
}) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setErrored(false);
  }, [src]);

  const effectiveSrc = !errored && src ? src : fallback;

  return (
    <img
      src={effectiveSrc}
      alt={alt}
      loading="lazy"
      onLoad={() => setLoaded(true)}
      onError={() => {
        if (!errored) setErrored(true);
        setLoaded(true);
      }}
      className={`transition-opacity duration-500 ${
        loaded ? 'opacity-100' : 'opacity-0'
      } ${className}`}
    />
  );
}
