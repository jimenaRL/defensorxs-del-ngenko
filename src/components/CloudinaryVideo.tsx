type Props = {
  label: string;
  src: string;
  poster?: string | null;
  captions?: string | null;
  locale: string;
  fallbackText: string;
};

export default function CloudinaryVideo({
  label,
  src,
  poster,
  captions,
  locale,
  fallbackText,
}: Props) {
  return (
    <figure className="w-full">
      <video
        aria-label={label}
        className="aspect-video w-full bg-black object-contain"
        autoPlay
        crossOrigin={captions ? "anonymous" : undefined}
        loop
        muted
        playsInline
        preload="metadata"
        poster={poster ?? undefined}
      >
        <source src={src} type="video/mp4" />
        {captions && (
          <track
            default
            kind="captions"
            src={captions}
            srcLang={locale}
            label={locale}
          />
        )}
        {fallbackText}
      </video>
      <figcaption className="sr-only">{label}</figcaption>
    </figure>
  );
}
