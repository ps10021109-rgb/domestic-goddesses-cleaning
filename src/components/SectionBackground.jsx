export default function SectionBackground({ src, alt = '' }) {
  return (
    <img
      src={src}
      alt={alt}
      aria-hidden={alt === ''}
      className="absolute inset-0 z-0 h-full w-full object-cover"
      loading="eager"
      decoding="async"
    />
  )
}
