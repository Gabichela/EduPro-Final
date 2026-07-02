import React from "react";

export default function SmartImage({
  src,
  alt,
  className,
  fallback = "/assets/course-placeholder.jpg",
}: {
  src?: string | null;
  alt?: string;
  className?: string;
  fallback?: string;
}) {
  const handleError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const img = e.currentTarget;
    if (!img.src.endsWith(fallback)) {
      img.src = fallback;
    }
  };

  const finalSrc = src || fallback;

  return (
    <img
      src={finalSrc}
      alt={alt ?? ""}
      className={className}
      onError={handleError}
    />
  );
}
