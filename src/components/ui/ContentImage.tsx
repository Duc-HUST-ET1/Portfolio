import { useState, type ReactNode } from 'react';
import type { ImageAsset } from '../../features/shared/types';

export function ContentImage({ image, className, fallback, eager = false }: { image: ImageAsset; className?: string; fallback: ReactNode; eager?: boolean }) {
  const [failedSrc, setFailedSrc] = useState<string>();
  if (failedSrc === image.src) return <>{fallback}</>;
  return <img className={className} src={image.src} alt={image.alt} width={image.width} height={image.height} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailedSrc(image.src)} />;
}
