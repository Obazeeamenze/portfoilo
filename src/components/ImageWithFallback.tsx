import { useState } from "react";
import { Image as ImageIcon } from "lucide-react";

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  /** shown when the image file is missing, tells you where to put it */
  hint: string;
  className?: string;
}

/** Shows your image, or a friendly placeholder if the file is not there yet. */
export default function ImageWithFallback({ src, alt, hint, className = "" }: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-ink-card p-4 text-center ${className}`}
      >
        <ImageIcon className="h-8 w-8 text-brand" aria-hidden="true" />
        <p className="max-w-[20ch] text-xs leading-snug text-white/60 sm:text-sm">{hint}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
