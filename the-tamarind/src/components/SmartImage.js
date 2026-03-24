"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

export function SmartImage({
  src,
  alt,
  fallbackSrc = "/food-placeholder.svg",
  ...props
}) {
  const initial = useMemo(() => src || fallbackSrc, [src, fallbackSrc]);
  const [currentSrc, setCurrentSrc] = useState(initial);

  return (
    <Image
      {...props}
      src={currentSrc}
      alt={alt}
      onError={() => {
        if (currentSrc !== fallbackSrc) setCurrentSrc(fallbackSrc);
      }}
    />
  );
}

