"use client";

import { useState } from "react";
import { ProductImage } from "@/components/ProductImage";
import { cn } from "@/lib/cn";

// Category → fallback tone for the SVG demo image (used when no real photo
// is set, or when the online image fails to load).
const CATEGORY_TONE: Record<string, string> = {
  burkha: "maroon",
  abaya: "charcoal",
  hijab: "rose",
  niqab: "navy",
  khimar: "plum",
  accessories: "gold",
};

function isUrl(v?: string) {
  return typeof v === "string" && /^https?:\/\//.test(v);
}

/**
 * Renders a real product photo (online URL) with a graceful fallback to the
 * branded SVG "demo image" if the URL is missing or fails to load. The value
 * can also be a legacy tone token (e.g. "maroon"), which renders the SVG.
 */
export function ProductMedia({
  src,
  label,
  category,
  className,
  imgClassName,
}: {
  src?: string;
  label: string;
  category?: string;
  className?: string;
  imgClassName?: string;
}) {
  const [errored, setErrored] = useState(false);
  const fallbackTone =
    (category && CATEGORY_TONE[category]) || (isUrl(src) ? "maroon" : src);

  if (!isUrl(src) || errored) {
    return (
      <ProductImage
        tone={fallbackTone}
        label={label}
        category={category}
        className={className}
      />
    );
  }

  return (
    <img
      src={src}
      alt={label}
      loading="lazy"
      onError={() => setErrored(true)}
      className={cn("h-full w-full object-cover", imgClassName, className)}
    />
  );
}
