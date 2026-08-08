"use client";

import { useState } from "react";
import Image from "next/image";

interface ProviderImageProps {
  src: string | null | undefined;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  className?: string;
  priority?: boolean;
}

const FALLBACK = "/placeholder.jpg";

/**
 * Image with a graceful fallback. Provider seed data references local
 * `/images/...` paths that may not be present in `public/`, so any image
 * that fails to load (or starts with a missing local path) falls back to
 * the bundled placeholder.
 */
export default function ProviderImage({
  src,
  alt,
  fill,
  width,
  height,
  sizes,
  className,
  priority,
}: ProviderImageProps) {
  const [failed, setFailed] = useState(false);

  const resolved = !src || failed ? FALLBACK : src;

  return (
    <Image
      src={resolved}
      alt={alt}
      fill={fill}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      sizes={sizes}
      className={className}
      priority={priority}
      onError={() => setFailed(true)}
    />
  );
}
